// Sparse, softly blended gestures are scheduled once, never randomised per frame.
export function createIdleMotion(random=Math.random) {
  const ease=(a,b,time)=>{const t=Math.max(0,Math.min(1,(time-a)/(b-a)));return t*t*(3-2*t);};
  let next=4+random()*4,gesture=null,wasBusy=false;
  return function sample(time,{busy=false}={}) {
    const breath=.5+.5*Math.sin(time*1.57+.08*Math.sin(time*.13));
    if(busy&&!wasBusy) { gesture=null;next=time+3+random()*4; }
    wasBusy=busy;
    if(!busy&&time>=next) {
      const kind=random()<.55?'glance':'tilt',duration=1.8+random()*1.8,side=random()<.5?-1:1;
      gesture={kind,start:time,duration,side,size:.12+random()*.09};
      next=time+duration+4+random()*7;
    }
    const result={breath,pitch:.005*Math.sin(time*1.4),yaw:0,roll:0,eyeYaw:0,eyePitch:0,kind:'rest'};
    if(!busy&&gesture) {
      const phase=(time-gesture.start)/gesture.duration;
      if(phase>=1)gesture=null;
      else if(phase>=0) {
        const elapsed=time-gesture.start;
        const eyeLead=ease(0,.055,elapsed)*(1-ease(gesture.duration-.55,gesture.duration-.49,elapsed));
        const envelope=ease(.06,.45,elapsed)*(1-ease(gesture.duration-.3,gesture.duration,elapsed));
        result.kind=gesture.kind;
        if(gesture.kind==='glance') {
          result.yaw=gesture.side*gesture.size*envelope;
          result.eyeYaw=Math.max(-.22,Math.min(.22,gesture.side*gesture.size*eyeLead-result.yaw));
        } else {
          result.roll=gesture.side*gesture.size*.75*envelope;result.pitch+=.035*envelope;
          result.eyeYaw=gesture.side*.065*eyeLead;result.eyePitch=.035*(eyeLead-envelope);
        }
      }
    }
    if(busy)result.pitch=0;
    return result;
  };
}
