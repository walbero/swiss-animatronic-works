export const STROKE_REPLIES = [
  { key:'stroke', text:'Mmmmh … das mag ich. Noch ein bisschen?' },
  { key:'stroke-good', text:'Oh, das tut gut.' },
  { key:'stroke-tickle', text:'Das kitzelt ein bisschen.' },
  { key:'stroke-more', text:'Genau da. Noch ein kleines bisschen.' },
  { key:'stroke-gentle', text:'So sanft mag ich das.' },
  { key:'stroke-cosy', text:'Ach, ist das gemütlich.' },
];
export function createStrokeReplyCycle(random=Math.random) {
  let bag=[],last=-1;
  return () => {
    if(!bag.length) {
      bag=STROKE_REPLIES.map((_,i)=>i);
      for(let i=bag.length-1;i>0;i--) { const j=Math.floor(random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]]; }
      if(bag[0]===last)[bag[0],bag[1]]=[bag[1],bag[0]];
    }
    last=bag.shift();return last;
  };
}
