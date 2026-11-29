import { Euler, Quaternion, Vector3 } from './vendor/three/three.module.js';

// Keep the head directed at the viewing camera in its parent's coordinates.
// Quaternion interpolation stays smooth when the view crosses the back of the model.
export function createCameraGaze(head) {
  const localTarget = new Vector3();
  const targetRotation = new Quaternion();
  const rotation = new Quaternion();
  const residual = new Quaternion();
  const residualAngles = new Euler(0,0,0,'YXZ');
  const eyeLead = {yaw:0,pitch:0};
  const delayedTarget = new Quaternion();
  const history = [];
  let elapsed = 0;
  const headDelay = .24;
  const angles = new Euler(0, 0, 0, 'YXZ');
  let initialized = false;
  return function update(targetWorld, delta, roll = 0, idle = {}) {
    head.parent.worldToLocal(localTarget.copy(targetWorld));
    localTarget.sub(head.position);
    if (localTarget.lengthSq() < 1e-10) return;
    angles.set(-Math.atan2(localTarget.y, Math.hypot(localTarget.x, localTarget.z))+(idle.pitch||0), Math.atan2(localTarget.x, localTarget.z)+(idle.yaw||0), roll, 'YXZ');
    targetRotation.setFromEuler(angles);
    if (!initialized) {
      rotation.copy(targetRotation);initialized=true;
      history.push({time:0,rotation:targetRotation.clone()});
    } else {
      const dt=Math.max(0,Math.min(.1,delta));elapsed+=dt;
      if(history.at(-1).time===elapsed)history.at(-1).rotation.copy(targetRotation);
      else history.push({time:elapsed,rotation:targetRotation.clone()});
      const delayedTime=elapsed-(idle.headDelay??headDelay);
      while(history.length>2&&history[1].time<=delayedTime)history.shift();
      const first=history[0],second=history[1];
      if(!second||delayedTime<=first.time)delayedTarget.copy(first.rotation);
      else delayedTarget.slerpQuaternions(first.rotation,second.rotation,Math.min(1,(delayedTime-first.time)/(second.time-first.time)));
      rotation.slerp(delayedTarget,1-Math.exp(-10*dt));
    }
    head.quaternion.copy(rotation);
    // Eyes can acquire a new target while the head is still catching up.
    residual.copy(rotation).invert().multiply(targetRotation);
    residualAngles.setFromQuaternion(residual,'YXZ');
    eyeLead.yaw=Math.max(-.23,Math.min(.23,residualAngles.y));
    eyeLead.pitch=Math.max(-.16,Math.min(.16,residualAngles.x));
    return eyeLead;
  };
}

export function winkClosure(time) {
  if (time < 0 || time >= .9) return 0;
  const ease = (a, b, value) => { const t = Math.max(0, Math.min(1, (value - a) / (b - a))); return t * t * (3 - 2 * t); };
  return ease(0, .2, time) * (1 - ease(.5, .9, time));
}

// A regular blink is brief and closes both eyes together, unlike a wink.
export function blinkClosure(time) {
  if (time < 0 || time >= .30) return 0;
  const ease = (a, b, value) => { const t = Math.max(0, Math.min(1, (value - a) / (b - a))); return t * t * (3 - 2 * t); };
  return ease(0, .07, time) * (1 - ease(.12, .30, time));
}
