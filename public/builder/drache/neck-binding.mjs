// Smooth the head/body transition along the actual connected mesh surface.
// Position welding also joins the duplicate vertices at UV and normal seams.
export function buildNeckField(geometry, initial) {
  const position = geometry.attributes.position;
  const count = position.count;
  const groupOf = new Int32Array(count).fill(-1);
  const groups = [], byPosition = new Map();
  const values = Float32Array.from(initial);
  const region = new Uint8Array(count);
  const core = (x,y,z) => (y >= .435 && Math.abs(x) < .12) || (y >= .295 && z >= .285 && Math.abs(x) < .115);
  for (let i = 0; i < count; i++) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i), ax = Math.abs(x);
    if (ax > .16 || y < .26 || y > .445 || z < 0) continue;
    const inside = ax < .145 && y > .27 && y < .435 && z > .01;
    const fixed = core(x,y,z) ? 1 : inside ? -1 : 0;
    const key = Math.round(x*1e6) + ',' + Math.round(y*1e6) + ',' + Math.round(z*1e6);
    let id = byPosition.get(key);
    if (id === undefined) { id = groups.length; byPosition.set(key,id); groups.push({ fixed, value: fixed >= 0 ? fixed : initial[i], neighbors: [], outside: 0, outsideSum: 0 }); }
    groupOf[i] = id;
    region[i] = inside ? 1 : 0;
  }
  const index = geometry.index;
  const n = index ? index.count : count;
  const vertexAt = offset => index ? index.getX(offset) : offset;
  const anchor = vertex => core(position.getX(vertex),position.getY(vertex),position.getZ(vertex)) ? 1 : 0;
  function edge(a,b) {
    const ga=groupOf[a],gb=groupOf[b];
    if(ga===gb) return;
    if(ga>=0) { const g=groups[ga]; if(gb>=0) g.neighbors.push(gb); else { g.outside++; g.outsideSum+=anchor(b); } }
    if(gb>=0) { const g=groups[gb]; if(ga>=0) g.neighbors.push(ga); else { g.outside++; g.outsideSum+=anchor(a); } }
  }
  for(let t=0;t+2<n;t+=3) { const a=vertexAt(t),b=vertexAt(t+1),c=vertexAt(t+2); if(groupOf[a]<0&&groupOf[b]<0&&groupOf[c]<0)continue; edge(a,b);edge(b,c);edge(c,a); }

  // A disconnected mouth/skin island supported only by head anchors belongs
  // wholly to the head, rather than being attached to the body by proximity.
  const seen=new Uint8Array(groups.length);
  let resolvedIslands=0;
  for(let start=0;start<groups.length;start++) {
    if(seen[start]||groups[start].fixed>=0)continue;
    const component=[start];seen[start]=1;let head=false,body=false,total=0;
    for(let p=0;p<component.length;p++) {
      const g=groups[component[p]];total+=g.value;
      head ||= g.outsideSum>0; body ||= g.outside>g.outsideSum;
      for(const neighbor of g.neighbors) {
        const other=groups[neighbor];
        if(other.fixed===1)head=true;
        else if(other.fixed===0)body=true;
        else if(!seen[neighbor]) { seen[neighbor]=1;component.push(neighbor); }
      }
    }
    if(!head||!body) {
      const value=head?1:body?0:(total/component.length>.5?1:0);
      for(const id of component) { groups[id].fixed=value;groups[id].value=value; }
      resolvedIslands++;
    }
  }
  const unknown=groups.flatMap((g,id)=>g.fixed<0?[id]:[]);
  let iterations=0,maxDelta=0;
  for(;iterations<220;iterations++) {
    maxDelta=0;
    for(const reverse of [false,true]) for(let p=0;p<unknown.length;p++) {
      const g=groups[unknown[reverse?unknown.length-1-p:p]];
      const degree=g.neighbors.length+g.outside;if(!degree)continue;
      let sum=g.outsideSum;for(const neighbor of g.neighbors)sum+=groups[neighbor].value;
      const next=sum/degree;maxDelta=Math.max(maxDelta,Math.abs(next-g.value));g.value=next;
    }
    if(maxDelta<1e-5)break;
  }
  let transitionVertices=0;
  for(let i=0;i<count;i++) {
    const id=groupOf[i];if(id<0)continue;
    values[i]=groups[id].value;
    if(region[i]&&values[i]>1e-5&&values[i]<1-1e-5)transitionVertices++;
  }
  return { values, region, stats:{ weldedGroups:groups.length, unknown:unknown.length, resolvedIslands, transitionVertices, iterations, maxDelta } };
}
