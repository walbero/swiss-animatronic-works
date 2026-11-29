const clamp = x => Math.max(0, Math.min(1, x));
const ease = (a, b, t) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };
const hop = (a, b, t) => t > a && t < b ? Math.sin(Math.PI * (t - a) / (b - a)) ** 2 : 0;

export function reactionAt(kind, time, hasLegs = false, hasTorso = false, replyIndex = 0) {
  if (kind === 'stroke' || kind === 'pinch') {
    const duration = kind === 'stroke' ? 2.8 : 2.1;
    if (time < 0 || time >= duration) return null;
    const envelope = ease(0,.16,time) * (1 - ease(duration - .65,duration,time));
    const stroke = kind === 'stroke';
    return {
      kind, message: stroke ? (STROKE_REPLIES[replyIndex]||STROKE_REPLIES[0]).text : 'Huch! Bitte ein bisschen sanfter.',
      headX: (stroke ? .035 : -.07) * envelope,
      headY: (stroke ? .035 : .10 * Math.sin(time * 8)) * envelope,
      headZ: (stroke ? -.13 : .06) * envelope,
      jawX: (stroke ? -.018 : -.08) * envelope,
      armL: hasTorso ? .10 * envelope : 0, armR: hasTorso ? -.10 * envelope : 0,
      handL: 0, handR: 0, rootY: 0, legL: 0, legR: 0,
      leftBlink: (stroke ? .45 : .8 * (1 - ease(.12,.5,time))) * envelope,
      rightBlink: (stroke ? .45 : .8 * (1 - ease(.12,.5,time))) * envelope,
    };
  }
  const duration = kind === 'torso' ? 4.8 : kind === 'legs' ? 3.2 : 3.4;
  if (time < 0 || time >= duration) return null;
  if (kind === 'torso') {
    const lift = ease(0, .65, time) * (1 - ease(4, 4.8, time));
    const glance = .20 * ease(.15,.65,time) * (1 - 2 * ease(1.25,1.9,time)) * (1 - ease(2.4,3,time));
    return {
      kind, message: time < 2.65 ? 'Oh! Meine Hände …' : 'Danke! Jetzt kann ich dich begrüssen.',
      headX: .14 * lift * (1 - ease(2.5,3.1,time)) + .045 * Math.sin(time * 6) * ease(2.9,3.3,time) * (1 - ease(4.1,4.7,time)),
      headY: glance, headZ: -.045 * ease(2.6,3.2,time) * lift,
      jawX: -.07 * lift, armL: .24 * lift, armR: -.24 * lift, handL: .25 * lift, handR: -.25 * lift,
      // Explicitly no root or leg movement during the upper-body discovery.
      rootY: 0, legL: 0, legR: 0,
    };
  }
  const jump = hasLegs ? .032 * hop(.35,1.15,time) + .022 * hop(1.45,2.15,time) : 0;
  const delight = ease(0,.4,time) * (1 - ease(duration - .6,duration,time));
  return {
    kind, message: kind === 'legs' ? 'Ich kann hüpfen! Juhuu!' : 'Juhu! Jetzt kann ich die Welt entdecken!',
    headX: .04 * Math.sin(time * 4) * delight, headY: .04 * Math.sin(time * 2), headZ: -.06 * delight,
    jawX: -.05 * delight, armL: hasTorso ? .28 * delight : 0, armR: hasTorso ? -.28 * delight : 0, handL: hasTorso ? .14 * delight : 0, handR: hasTorso ? -.14 * delight : 0,
    rootY: jump, legL: hasLegs ? .10 * delight : 0, legR: hasLegs ? .10 * delight : 0,
  };
}
import { STROKE_REPLIES } from './stroke-replies.mjs';
