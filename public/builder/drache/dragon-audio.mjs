import { DRAGON_GREETING, VOICE_CLIPS, VOICE_NAME, VOICE_VERSION } from './voice-clips.mjs';
import { sampleSpeechMouth } from './mouth-motion.mjs';
export { DRAGON_GREETING };
const muteKey = 'saw.dragon.voice-muted';
const normalize = text => text.normalize('NFC').replace(/\s+/g,' ').trim();
const clips = new Map(VOICE_CLIPS.map(clip=>[normalize(clip.text),clip]));

// The character always uses the approved, locally supplied creature voice.
// There is deliberately no automatic fallback to a system/browser voice.
export function createDragonVoice(options = {}) {
  const Audio = options.Audio ?? globalThis.Audio;
  const player = options.audioElement;
  const schedule = options.schedule ?? globalThis.setTimeout;
  const unschedule = options.unschedule ?? globalThis.clearTimeout;
  let storage = options.storage;
  try { storage ??= globalThis.localStorage; } catch { /* Optional preference. */ }
  let enabled = true;
  try { enabled = storage?.getItem(muteKey) !== '1'; } catch { /* Optional preference. */ }
  const supported = Boolean(player || Audio);
  let visible = true, disposed = false, active = null, pending = '', timer = null;
  let state = supported ? enabled ? 'idle' : 'muted' : 'unsupported';
  let starts = 0;
  let mouthTracks=options.tracks||{},tracksReady=Boolean(options.tracks);
  let trackLoadPending=false,nextTrackLoad=0;
  function publish(next,error='') {
    state = next;
    options.onState?.({state,enabled,supported,error,starts,voiceName:VOICE_NAME,clip:active?.clipKey||'',tracksReady});
  }
  function clearTimer() { if(timer!==null)unschedule(timer);timer=null; }
  function cancelActive() {
    clearTimer();
    const previous=active;active=null;
    if(!previous)return;
    previous.audio.onplaying=previous.audio.onended=previous.audio.onerror=null;
    previous.audio.pause();
    try { previous.audio.currentTime=0; } catch { /* Not yet decoded. */ }
    if(previous.started)options.onEnd?.();
  }
  function pump() {
    if(!supported||!enabled||!visible||disposed||active||!pending)return;
    const text=pending;pending='';
    const clip=clips.get(normalize(text));
    if(!clip) { publish('error','clip-unavailable');return; }
    // Reuse the element unlocked by the visitor. The mouth samples this exact
    // player's clock, including pauses and buffering, instead of a second timer.
    const audio=player||new Audio(clip.url);
    audio.preload='auto';audio.muted=false;audio.volume=.8;
    if(player) { audio.src=clip.url;audio.load(); }
    const current={audio,text,clipKey:clip.key,started:false};active=current;
    const failed=issue=>{
      if(active!==current)return;
      const wasStarted=current.started;cancelActive();
      if(!wasStarted&&(issue==='not-allowed'||issue==='start-timeout')) {
        pending||=text;publish('waiting',issue);
      } else { pending='';publish('error',issue); }
    };
    const started=()=>{
      if(active!==current||current.started)return;
      clearTimer();current.started=true;starts++;
      publish('speaking');options.onStart?.(text);
    };
    audio.onplaying=started;
    audio.onended=()=>{
      if(active!==current)return;
      clearTimer();active=null;
      audio.onplaying=audio.onended=audio.onerror=null;
      options.onEnd?.();publish('idle');pump();
    };
    audio.onerror=()=>failed('audio-'+(audio.error?.code||'unavailable'));
    publish('starting');timer=schedule(()=>failed('start-timeout'),10000);
    try { audio.play()?.then(()=>{if(!audio.paused&&!audio.ended)started();}).catch(issue=>failed(issue.name==='NotAllowedError'?'not-allowed':issue.name||'playback-failed')); }
    catch(issue) { failed(issue.name==='NotAllowedError'?'not-allowed':issue.name||'playback-failed'); }
  }
  publish(state);
  function loadTracks() {
    if(options.tracks||!globalThis.fetch||tracksReady||trackLoadPending||disposed||Date.now()<nextTrackLoad)return;
    trackLoadPending=true;
    fetch(new URL('./assets/voice/mouth-tracks.json?v='+VOICE_VERSION,import.meta.url),{cache:'no-store'}).then(response=>{if(!response.ok)throw new Error('Mundspuren fehlen');return response.json();}).then(data=>{mouthTracks=data;tracksReady=true;publish(state);}).catch(()=>{ /* Retry after the next interaction, without changing the voice. */ }).finally(()=>{trackLoadPending=false;nextTrackLoad=Date.now()+3000;});
  }
  loadTracks();
  function setEnabled(value) {
    enabled=Boolean(value);
    try { storage?.setItem(muteKey,enabled?'0':'1'); } catch { /* Optional preference. */ }
    pending='';cancelActive();publish(!supported?'unsupported':enabled?'idle':'muted');
  }
  return {
    say(text,{interrupt=false}={}) {
      if(!enabled||!supported||!visible||disposed||!text?.trim())return false;
      if(active?.text===text||pending===text)return false;
      pending=text.trim();if(interrupt)cancelActive();pump();return true;
    },
    // A dedicated listen action is explicit consent to play this sentence,
    // even when an earlier visit saved mute. Keep play() inside that gesture.
    listen(text) {
      if(!supported||!visible||disposed||!text?.trim())return false;
      setEnabled(true);loadTracks();pending=text.trim();pump();return true;
    },
    unlock() {
      if(!enabled||!visible||disposed)return;
      loadTracks();
      if(active&&!active.started) { pending||=active.text;cancelActive(); }
      if(state==='waiting'||pending)pump();
    },
    setEnabled,
    setVisible(value) {
      visible=Boolean(value);
      if(!visible) { pending='';cancelActive();publish(!supported?'unsupported':enabled?'idle':'muted'); }
    },
    destroy() { disposed=true;pending='';cancelActive(); },
    get enabled() { return enabled; },
    get speaking() { return state==='speaking'||state==='starting'; },
    get state() { return state; },
    get hasSpoken() { return starts>0; },
    get currentClip() { return active?.clipKey||''; },
    sampleMouth() { if(active?.started&&!tracksReady)loadTracks();return active?.started&&!active.audio.paused&&!active.audio.ended ? {active:1,...sampleSpeechMouth(mouthTracks[active.clipKey],active.audio.currentTime)} : {active:0,open:0,width:0,side:0}; },
  };
}
