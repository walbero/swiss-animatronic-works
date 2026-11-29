const clamp = (x, min, max) => Math.max(min, Math.min(max, x));

// Only transient movement values leave the vision worker. No identity/emotion inference.
export function faceSignals(result) {
  const points = result.faceLandmarks?.[0];
  if (![33,263,1].every(index=>Number.isFinite(points?.[index]?.x)&&Number.isFinite(points?.[index]?.y))) return null;
  const a = points[33], b = points[263], nose = points[1];
  const span = Math.hypot(b.x - a.x, b.y - a.y);
  if (span < .035 || !nose) return null;
  const scores = Object.fromEntries((result.faceBlendshapes?.[0]?.categories || []).map(item => [item.categoryName, item.score]));
  const score = name => Number.isFinite(scores[name]) ? clamp(scores[name],0,1) : 0;
  const blink = value => { const closed=clamp((value-.12)/.58,0,1);return closed*closed*(3-2*closed); };
  return {
    // Mirror horizontally, like the visitor's preview, without rotating the body.
    yaw: clamp(-(nose.x - (a.x + b.x) / 2) / span * 1.5, -.30, .30),
    pitch: clamp(((nose.y - (a.y + b.y) / 2) / span - .45) * .8, -.22, .22),
    roll: clamp(Math.atan2(b.y - a.y, b.x - a.x), -.30, .30),
    leftBlink: blink(score('eyeBlinkRight')),
    rightBlink: blink(score('eyeBlinkLeft')),
    mouthOpen: clamp((score('jawOpen')-.025)/.60,0,1),
    smile: clamp(((score('mouthSmileLeft')+score('mouthSmileRight'))/2-.08)/.62,0,1),
  };
}
