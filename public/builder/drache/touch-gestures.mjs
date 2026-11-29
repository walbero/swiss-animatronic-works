// Explicit interaction modes keep orbit drags separate from touching the figure.
export function resolveTouch(mode, gesture) {
  if (gesture.cancelled || !gesture.startHit || !gesture.endHit) return null;
  if (mode === 'pinch' && gesture.distance <= 12 && gesture.duration <= 900) return 'pinch';
  if (mode === 'stroke' && gesture.distance >= 18 && gesture.duration >= 100) return 'stroke';
  return null;
}

