const clamp=value=>Math.max(0,Math.min(1,value));
// Actual audio energy and supplied word times drive these small, schematic
// shapes. Direction tags, humming, laughter and gaps have no speech movement.
export function sampleSpeechMouth(track,time) {
  const still={open:0,width:0,side:0};
  if(!track||time<0||time>=track.duration)return still;
  const word=track.words.find(word=>time>=word.s&&time<=word.e);
  if(!word)return still;
  const index=time/track.step,low=Math.floor(index),fraction=index-low;
  const energy=((track.levels[low]||0)*(1-fraction)+(track.levels[low+1]||0)*fraction)/255;
  if(energy<.025)return still;
  const text=word.text.toLowerCase(),wide=/[ieä]/.test(text),round=/[ouüö]/.test(text)&&!wide;
  const gate=clamp((time-word.s)/.025)*clamp((word.e-time)/.035);
  const open=clamp(energy*gate*(round?.65:wide?.8:1));
  const hash=[...text].reduce((sum,char)=>sum+char.charCodeAt(0),0);
  return {open,width:(wide?.014:round?-.012:0)*open,side:(hash%2?1:-1)*.006*open};
}
