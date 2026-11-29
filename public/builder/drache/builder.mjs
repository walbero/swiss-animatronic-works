import { calculatePrice, money, normalizeSelection, selectedMotion, MODULES } from './catalog.mjs';
import { createDragonViewer } from './viewer.mjs';
import { createCameraSession } from './camera-session.mjs';
import { createDragonVoice, DRAGON_GREETING } from './dragon-audio.mjs';
import { DRAGON_JOKE } from './voice-clips.mjs';

const byId = id => document.getElementById(id);
let selection = normalizeSelection();
let viewer;
let ready = false;
let platformReady = false;
let paused = false;
let staticOriginal = false;
let cameraState = 'idle';
let momentActive = false;
let greetingFinished = false;
let currentMoment = null;
let spokenMessage = '';
let jokeCaptionTimer;
const chatterTimers = [];
const inputs = Object.fromEntries(['torso', 'legs', 'platform'].map(key => [key, byId('option-' + key)]));
const descriptions = {
  Entdecken: 'Er schaut sich um und zwinkert dir zu.',
  Winken: 'Er entdeckt seine Hände, staunt – und bedankt sich bei dir.',
  Beine: 'Er hüpft vor Freude über seine neue Beweglichkeit.',
  Freude: 'Die Fahrplattform ist da – und dein Drache freut sich über die neue Freiheit.',
};

function showEncounterMessage() {
  const text = spokenMessage || currentMoment?.message || (!greetingFinished ? DRAGON_GREETING : '');
  byId('greeting-bubble').hidden = !text;
  if (text) byId('greeting-bubble').textContent = text;
  byId('viewer-message').hidden = Boolean(text);
}
const voice = createDragonVoice({
  audioElement: byId('dragon-audio-player'),
  onState: ({ state, enabled, supported, error, starts, voiceName, clip, tracksReady }) => {
    const button = byId('sound-toggle');
    const needsStart = state === 'waiting' || state === 'error';
    const label = !supported ? 'Stimme in diesem Browser nicht verfügbar' : needsStart ? 'Ton starten' : enabled ? 'Ton ausschalten' : 'Ton einschalten';
    button.disabled = !supported;
    button.setAttribute('aria-pressed', String(enabled && supported));
    button.setAttribute('aria-label', label);
    button.title = label;
    button.classList.toggle('needs-start', supported && (needsStart || !enabled));
    byId('sound-label').hidden = !supported || (!needsStart && enabled);
    byId('sound-label').textContent = needsStart ? 'Ton starten' : 'Ton an';
    button.dataset.voiceState = state;
    button.dataset.voiceStarts = String(starts);
    button.dataset.voiceName = voiceName;
    button.dataset.voiceClip = clip;
    button.dataset.mouthTracksReady = String(tracksReady);
    button.dataset.voiceError = error;
    byId('voice-status').textContent = !supported ? 'Die Texte bleiben sichtbar. Dieser Browser bietet keine Stimme.' : needsStart ? 'Klicke auf Ton starten oder Witz anhören.' : enabled ? 'Ton an' : 'Ton aus';
  },
  onStart: text => { spokenMessage = text; showEncounterMessage(); },
  onEnd: () => { spokenMessage = ''; showEncounterMessage(); },
});
voice.setVisible(!document.hidden);
byId('sound-toggle').addEventListener('click', () => {
  if (voice.state === 'waiting') { voice.unlock(); return; }
  if (ready && (!voice.enabled || voice.state === 'error')) {
    voice.listen('Da bin ich wieder! Schön, dass du mir zuhörst.');
    return;
  }
  voice.setEnabled(!voice.enabled);
});
byId('joke-button').addEventListener('click', () => {
  spokenMessage = DRAGON_JOKE;
  showEncounterMessage();
  voice.setVisible(!document.hidden);
  voice.listen(DRAGON_JOKE);
  clearTimeout(jokeCaptionTimer);
  jokeCaptionTimer = setTimeout(() => { if(spokenMessage===DRAGON_JOKE) { spokenMessage='';showEncounterMessage(); } },30000);
});
// Retry only from a real gesture when autoplay was refused or left pending.
document.addEventListener('pointerup', event => { if (!event.target.closest('#sound-toggle, #joke-button')) voice.unlock(); });
document.addEventListener('keydown', event => { if (!event.repeat && !event.target.closest('#sound-toggle, #joke-button')) voice.unlock(); });
function startChatter({ greet = true } = {}) {
  chatterTimers.splice(0).forEach(clearTimeout);
  if (greet) voice.say(DRAGON_GREETING);
  for (const [delay, line] of [
    [22000, () => 'Du kannst mich auch von allen Seiten anschauen.'],
    [48000, () => selection.torso ? 'Du kannst mich auch streicheln. Aber bitte nicht zu fest zwicken.' : 'Wie wäre es, wenn wir zusammen meine Hände entdecken?'],
  ]) chatterTimers.push(setTimeout(() => {
    if (!document.hidden && !camera.active && !camera.pending && !momentActive && !voice.speaking && voice.state !== 'waiting') voice.say(line());
  }, delay));
}

function updateControls() {
  for (const key of Object.keys(inputs)) {
    inputs[key].checked = selection[key];
    inputs[key].closest('label').querySelector('.module-price').textContent = '+ ' + money(MODULES[key].amount);
  }
  inputs.torso.disabled = !ready;
  inputs.legs.disabled = !ready || !selection.torso;
  inputs.platform.disabled = !ready || !platformReady;
  byId('legs-description').textContent = selection.torso ? 'Er hüpft vor Freude über seine beweglichen Beine.' : 'Mit Oberkörper wählbar · er hüpft vor Freude.';
  byId('platform-description').textContent = !platformReady ? 'Deine iRobot-Plattform wird vorbereitet.' : 'Deine iRobot-Plattform · auch mit starren Beinen.';
  byId('motion-toggle').disabled = !ready || staticOriginal;
  byId('motion-toggle').textContent = paused ? 'Bewegung starten' : 'Bewegung pausieren';
  byId('motion-toggle').setAttribute('aria-pressed', String(paused));
  byId('camera-start').disabled = !ready || staticOriginal || ['requesting','starting','loading'].includes(cameraState);
  byId('camera-open').disabled = !ready || staticOriginal || !greetingFinished;
  byId('joke-button').disabled = !ready || staticOriginal;
  if (staticOriginal) byId('motion-toggle').textContent = 'Originalmodell';
  for (const button of document.querySelectorAll('button[data-interaction]')) button.disabled = !ready || staticOriginal;
  for (const button of document.querySelectorAll('[data-demo]')) {
    const key = button.dataset.demo;
    button.disabled = !ready || staticOriginal || (key === 'wave' && !selection.torso) || (key === 'legs' && !selection.legs) || (key === 'joy' && (!selection.platform || !platformReady));
    button.classList.toggle('is-active', (key === 'wink' && !selection.torso) || (key === 'wave' && selection.torso && !selection.legs && !selection.platform) || (key === 'legs' && selection.legs && !selection.platform) || (key === 'joy' && selection.platform));
  }
}

function render() {
  const price = calculatePrice(selection);
  selection = price.selection;
  byId('total-price').textContent = money(price.total);
  byId('price-items').replaceChildren(...price.items.map((item, index) => {
    const row = document.createElement('tr');
    if (index >= 3) row.className = 'extra';
    const title = document.createElement('th');
    title.scope = 'row';
    title.textContent = item.label;
    const amount = document.createElement('td');
    amount.textContent = money(item.amount);
    row.append(title, amount);
    return row;
  }));
  byId('module-heading').textContent = selection.legs ? 'Kopf, Arme und Beine beweglich' : selection.torso ? 'Kopf, Oberkörper und Arme beweglich' : 'Kopf beweglich · Körper in Ruhe';
  byId('module-status').textContent = descriptions[selectedMotion(selection)];
  if (ready) byId('viewer-message').textContent = staticOriginal ? 'Unverformtes 3D-Original · Bewegungsübertragung wird korrigiert.' : descriptions[selectedMotion(selection)];
  updateControls();
  viewer?.setSelection(selection);
}

for (const [key, input] of Object.entries(inputs)) input.addEventListener('change', () => {
  selection = normalizeSelection({ ...selection, [key]: input.checked });
  render();
});
byId('dragon-name').addEventListener('input', event => { byId('dragon-heading').textContent = event.target.value.trim().slice(0, 32) || 'deinen Drachen'; });
byId('motion-toggle').addEventListener('click', () => { paused = !paused; viewer?.setPaused(paused); updateControls(); });
for (const button of document.querySelectorAll('[data-demo]')) button.addEventListener('click', () => viewer?.demo(button.dataset.demo));
const interactionHints = { rotate: 'Ziehen zum Drehen · Scrollen zum Zoomen', stroke: 'Maustaste halten und sanft über die Figur ziehen', pinch: 'Die Figur kurz anklicken' };
for (const button of document.querySelectorAll('button[data-interaction]')) button.addEventListener('click', () => {
  const mode = button.dataset.interaction;
  viewer?.setInteractionMode(mode);
  byId('interaction-hint').textContent = interactionHints[mode];
  for (const option of document.querySelectorAll('button[data-interaction]')) option.setAttribute('aria-pressed', String(option === button));
});

const cameraMessages = {
  idle: 'Neige deinen Kopf, öffne den Mund oder lächle – ich mache mit.',
  requesting: 'Bitte erlaube die Kamera in der Abfrage deines Browsers. Du kannst jederzeit abbrechen.',
  starting: 'Die Kamera ist freigegeben. Ich warte auf ihr Bild …',
  loading: 'Einen kleinen Moment – ich bereite unser Kennenlernen vor.',
  searching: 'Die Kamera ist an. Schau in die Kamera, damit ich deinen Kopf und dein Zwinkern sehen kann.',
  active: 'Schön, dir zu begegnen. Ich mache deine Kopfbewegungen, deinen Mund, dein Augenschliessen und dein Lächeln mit.',
  declined: 'Wir lernen uns auch ohne Kamera kennen.',
  stopped: 'Die Kamera ist ausgeschaltet. Schön, dass du hier bist.',
  denied: 'Der Kamerazugriff wurde blockiert. Erlaube die Kamera für diese Seite neben der Browser-Adressleiste und versuche es erneut.',
  missing: 'Hier ist keine Kamera verfügbar. Wir machen ohne Kamera weiter.',
  occupied: 'Der Browser darf auf die Kamera zugreifen, kann ihren Videokanal aber nicht öffnen. Das kann an einer Belegung oder am Kameratreiber liegen. Der reine Kameratest unten hilft beim Eingrenzen.',
  unsupported: 'Dieser Browser unterstützt unsere Kamera-Begegnung hier noch nicht. Ohne Kamera geht es weiter.',
  error: 'Die Kamera-Begegnung konnte nicht starten. Die Kamera ist aus – versuche es später noch einmal.',
  'device-error': 'Die Kamera konnte nicht geöffnet werden. Prüfe die ausgewählte Kamera im Browser und versuche es erneut.',
  'preview-error': 'Die Kamera wurde freigegeben, aber ihr Videobild startet nicht. Bitte versuche es erneut.',
  'processing-error': 'Die Kamera wurde freigegeben, aber die lokale Gesichtserkennung konnte nicht starten. Die Fehlerdetails stehen unten.',
  'no-frames': 'Es kommen keine neuen Kamerabilder an. Die Kamera ist ausgeschaltet. Bitte versuche es erneut.',
};
const camera = createCameraSession(byId('camera-video'), {
  onFace: value => viewer?.setFace(value),
  onPreview: video => {
    if (byId('camera-card').hidden) return;
    byId('camera-preview').getContext('2d').drawImage(video, 0, 0, 160, 120);
  },
  onState: (state, issue) => {
    if (state === cameraState) return;
    cameraState = state;
    const live = ['starting','loading','searching','active'].includes(state);
    const busy = ['requesting','starting','loading'].includes(state);
    byId('camera-card').dataset.cameraState = state;
    byId('camera-heading').textContent = live ? 'Deine Kamera ist freigegeben.' : state === 'idle' || state === 'requesting' ? 'Darf ich deine Kamera benutzen?' : state === 'denied' ? 'Die Kamera braucht deine Freigabe.' : ['stopped','declined'].includes(state) ? 'Die Kamera ist ausgeschaltet.' : 'Die Kamera konnte nicht starten.';
    byId('camera-status').textContent = cameraMessages[state];
    byId('camera-preview').hidden = !live;
    byId('camera-debug').hidden = !issue;
    byId('camera-debug-text').textContent = issue ? issue.stage + ': ' + issue.name + ' · ' + issue.detail : '';
    byId('camera-stop').hidden = !live && !busy;
    byId('camera-start').hidden = live || busy;
    byId('camera-decline').hidden = live || busy || state !== 'idle';
    byId('camera-start').textContent = state === 'idle' ? 'Ja, ausprobieren' : 'Kamera ausprobieren';
    const cameraOn = live;
    byId('camera-open').classList.toggle('is-active', cameraOn);
    byId('camera-open').setAttribute('aria-pressed', String(cameraOn));
    byId('camera-open').setAttribute('aria-label', cameraOn ? 'Kamera ausschalten' : 'Kamera-Begegnung öffnen');
    byId('camera-open').title = cameraOn ? 'Kamera ist an · klicken zum Ausschalten' : 'Darf ich deine Kamera benutzen?';
    if (issue || ['denied','missing','occupied','unsupported'].includes(state)) setCameraPopup(true);
    if (state === 'searching' && paused) viewer?.setPaused(false);
    updateControls();
  },
});
function setCameraPopup(open) {
  byId('camera-card').hidden = !open;
  byId('camera-open').setAttribute('aria-expanded', String(open));
}
function closeCameraPopup() {
  setCameraPopup(false);
  byId('camera-open').focus();
}
byId('camera-open').addEventListener('click', () => {
  if (camera.active || camera.pending) { camera.stop(); setCameraPopup(false); return; }
  const open = byId('camera-card').hidden;
  setCameraPopup(open);
  if (open) byId('camera-start').focus();
});
byId('camera-close').addEventListener('click', closeCameraPopup);
byId('camera-card').addEventListener('keydown', event => { if (event.key === 'Escape') { event.preventDefault(); closeCameraPopup(); } });
document.addEventListener('pointerdown', event => { if (!byId('camera-card').hidden && !event.target.closest('.camera-dock') && !camera.pending) closeCameraPopup(); });
byId('camera-start').addEventListener('click', () => camera.start());
byId('camera-decline').addEventListener('click', () => { camera.stop('declined'); setCameraPopup(false); byId('camera-open').focus(); });
byId('camera-stop').addEventListener('click', () => { camera.stop(); setCameraPopup(false); byId('camera-open').focus(); });
document.addEventListener('visibilitychange', () => {
  camera.setVisible(!document.hidden); voice.setVisible(!document.hidden);
  if (!document.hidden && ready && !staticOriginal && !voice.hasSpoken) startChatter();
});
// A cached page can return through the Back button. Suspend, rather than
// permanently destroy, its player so the next listen action still works.
window.addEventListener('pagehide', () => { camera.stop(); voice.setVisible(false); chatterTimers.splice(0).forEach(clearTimeout); clearTimeout(jokeCaptionTimer); });
window.addEventListener('pageshow', event => {
  voice.setVisible(!document.hidden);
  if (event.persisted && ready && !staticOriginal) startChatter({greet:!voice.hasSpoken});
});

render();
try {
  viewer = createDragonViewer(byId('dragon-stage'), {
    sampleSpeech: () => voice.sampleMouth(),
    useAnimatedModel: new URLSearchParams(window.location.search).get('original') !== '1',
    // Download is only part of loading: keep room for decoding and preparation.
    onProgress: amount => { byId('loading-progress').value = .9 * amount; byId('loading-label').textContent = amount >= 1 ? 'Gleich kannst du mich kennenlernen …' : 'Ich bin gleich bei dir …'; },
    onPlatform: available => { platformReady = available; updateControls(); },
    onReady: state => { ready = true; paused = state.paused; staticOriginal = state.staticOriginal; byId('loading-progress').value = 1; byId('model-loading').hidden = true; byId('dragon-stage').setAttribute('aria-busy','false'); render(); showEncounterMessage(); if (!staticOriginal) startChatter(); },
    onGreetingComplete: () => { greetingFinished = true; showEncounterMessage(); updateControls(); },
    onMoment: moment => {
      momentActive = Boolean(moment);
      currentMoment = moment;
      showEncounterMessage();
      if (moment) voice.say(moment.message, { interrupt: moment.kind!=='stroke'||!voice.currentClip.startsWith('stroke') });
      byId('viewer-message').textContent = moment ? moment.message : descriptions[selectedMotion(selection)];
    },
    onPaused: value => { paused = value; if (paused && (camera.active || camera.pending)) camera.stop(); updateControls(); },
    onError: error => { console.error(error); byId('loading-label').textContent = 'Die 3D-Ansicht konnte nicht geladen werden. Bitte lade die Seite erneut.'; byId('loading-progress').hidden = true; byId('model-loading').dataset.state = 'error'; byId('model-loading').setAttribute('role', 'alert'); byId('dragon-stage').setAttribute('aria-busy','false'); },
  });
} catch (error) {
  console.error(error);
  byId('loading-label').textContent = 'Dieser Browser konnte die 3D-Ansicht nicht starten.';
  byId('loading-progress').hidden = true;
  byId('model-loading').dataset.state = 'error';
  byId('model-loading').setAttribute('role','alert');
  byId('dragon-stage').setAttribute('aria-busy','false');
}
