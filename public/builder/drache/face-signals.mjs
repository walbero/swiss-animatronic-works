const clamp = (x, min, max) => Math.max(min, Math.min(max, x));

// Only transient movement values leave the vision worker. No identity/emotion inference.
export function faceSignals(result) {
  const points = result.faceLandmarks?.[0];
  if (!points?.[263]) return null;
  const a = points[33], b = points[263], nose = points[1];
  const span = Math.hypot(b.x - a.x, b.y - a.y);
  if (span < .035 || !nose) return null;
  const scores = Object.fromEntries((result.faceBlendshapes?.[0]?.categories || []).map(item => [item.categoryName, item.score]));
  return {
    yaw: clamp((nose.x - (a.x + b.x) / 2) / span * 1.1, -.18, .18),
    pitch: clamp(((nose.y - (a.y + b.y) / 2) / span - .45) * .4, -.10, .10),
    roll: clamp(Math.atan2(b.y - a.y, b.x - a.x), -.20, .20),
    leftBlink: clamp(scores.eyeBlinkRight || 0, 0, 1),
    rightBlink: clamp(scores.eyeBlinkLeft || 0, 0, 1),
  };
}
