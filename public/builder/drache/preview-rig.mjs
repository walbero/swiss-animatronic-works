import * as THREE from './vendor/three/three.module.js';
import { createCameraGaze } from './gaze.mjs';
import { buildNeckField } from './neck-binding.mjs';

// A reversible demonstration rig bound directly to the unchanged static model.
// It is separate from the engineering/production Blender rig.
const smooth = (a, b, x) => { const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

export function makePreviewRig(source) {
  source.updateMatrixWorld(true);
  const sourceMeshes = [];
  source.traverse(node => { if (node.isMesh) sourceMeshes.push(node); });
  if (sourceMeshes.length !== 1) throw new Error('Die Originalfigur erwartet genau ein Darstellungsnetz.');
  const original = sourceMeshes[0];
  const geometry = original.geometry.clone();
  geometry.applyMatrix4(original.matrixWorld);
  geometry.computeBoundingBox();
  const bounds = geometry.boundingBox;
  const scale = .58 / (bounds.max.y - bounds.min.y);
  const center = bounds.getCenter(new THREE.Vector3());
  geometry.translate(-center.x, -bounds.min.y, -center.z);
  geometry.scale(scale, scale, scale);

  const definitions = [
    ['root', null, [0,0,0]],
    ['torso', 'root', [0,.26,.20]],
    ['head', 'torso', [0,.385,.16]],
    ['jaw', 'head', [0,.405,.245]],
    ['armLeft', 'torso', [.135,.325,.20]],
    ['armRight', 'torso', [-.135,.325,.20]],
    ['legLeft', 'root', [.095,.17,.20]],
    ['legRight', 'root', [-.095,.17,.20]],
    ['eyeLeft', 'head', [.067,.476,.294]],
    ['eyeRight', 'head', [-.063,.476,.294]],
    ['handLeft', 'armLeft', [.245,.325,.20]],
    ['handRight', 'armRight', [-.245,.325,.20]],
  ];
  // Intermediate rotations avoid the collapse caused by directly blending a
  // stationary body with a head turned by 90–180 degrees.
  const neckSegments = 8;
  for(let step=1;step<neckSegments;step++) definitions.push(['neckBlend'+step,'torso',[0,.385,.16]]);
  const breathIndex=definitions.length;
  definitions.push(['breath','torso',[0,.275,.22]]);
  const bones = [];
  const named = {};
  const pivots = {};
  for (const [name, parent, point] of definitions) {
    const bone = new THREE.Bone();
    bone.name = 'Preview_' + name;
    pivots[name] = new THREE.Vector3(...point);
    bone.position.copy(pivots[name]);
    if (parent) { bone.position.sub(pivots[parent]); named[parent].add(bone); }
    named[name] = bone;
    bones.push(bone);
  }
  const positions = geometry.attributes.position;
  const initialHead = new Float32Array(positions.count);
  for(let i=0;i<positions.count;i++) {
    const x=positions.getX(i),y=positions.getY(i),z=positions.getZ(i),ax=Math.abs(x);
    const lowerFace=smooth(.28,.29,y)*smooth(.275,.285,z)*(1-smooth(.115,.145,ax));
    initialHead[i]=Math.max(lowerFace,smooth(.37,.43,y)*(1-smooth(.12,.15,ax))*Math.max(smooth(.04,.10,z),smooth(.43,.46,y)));
  }
  const neckField = buildNeckField(geometry, initialHead);
  const neckPalette = [1,...Array.from({length:neckSegments-1},(_,i)=>12+i),2];
  const indices = new Uint16Array(positions.count * 4);
  const weights = new Float32Array(positions.count * 4);
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i), y = positions.getY(i), z = positions.getZ(i), ax = Math.abs(x);
    const eyeMask = (cx) => {
      const q = ((x - cx) / .034) ** 2 + ((y - .476) / .035) ** 2 + ((z - .315) / .055) ** 2;
      return 1 - smooth(1.15, 2.0, q);
    };
    const eyeL = eyeMask(.067), eyeR = eyeMask(-.063);
    // The lower jaw sits below a sloping mouth line. Upper teeth and the
    // neck transition must not be pulled by the speaking movement.
    const mouthLine = .405 - .40 * (z - .25);
    const jaw = smooth(.295,.315,y) * (1 - smooth(mouthLine-.012,mouthLine+.012,y)) * smooth(.265,.29,z) * (1 - smooth(.095,.12,ax)) * (neckField.values[i]>.999?1:0);
    // The jaw can articulate inside the head, but must not retain a body/root
    // influence when the whole head turns. Blend only at the back of the neck.
    const head = Math.max(eyeL, eyeR, neckField.values[i]);
    const arm = smooth(.105,.185,ax) * smooth(.275,.305,y) * (1 - smooth(.385,.435,y)) * smooth(-.025,.12,z);
    const leg = (1 - smooth(.15,.23,y)) * smooth(.025,.075,ax) * smooth(.07,.16,z);
    const torso = smooth(.23,.29,y) * (1 - smooth(.38,.44,y)) * smooth(.04,.16,z);
    const result = new Float64Array(bones.length);
    let remaining = 1;
    result[8] = eyeL; remaining -= result[8];
    result[9] = Math.min(remaining, eyeR); remaining -= result[9];
    result[3] = remaining * jaw; remaining -= result[3];
    result[2] = remaining * head; remaining -= result[2];
    const armIndex = x >= 0 ? 4 : 5;
    const handIndex = x >= 0 ? 10 : 11;
    const limb = remaining * arm;
    const hand = smooth(.22,.285,ax);
    result[armIndex] = limb * (1 - hand);
    result[handIndex] = limb * hand;
    remaining -= limb;
    result[x >= 0 ? 6 : 7] = remaining * leg;
    remaining *= 1 - leg;
    result[1] = remaining * torso;
    result[0] = remaining * (1 - torso);
    // A local chest influence provides breathing without moving locked limbs,
    // the neck, or the camera-facing head.
    const chest=smooth(.205,.245,y)*(1-smooth(.30,.335,y))*(1-smooth(.07,.115,ax))*smooth(.17,.245,z);
    if(neckField.region[i] && head>1e-5 && head<1-1e-5) {
      result.fill(0);
      const band=head*neckSegments,low=Math.min(neckSegments-1,Math.floor(band)),fraction=band-low;
      result[neckPalette[low]]=1-fraction;
      result[neckPalette[low+1]]=fraction;
    }
    result[breathIndex]=(result[0]+result[1])*chest;
    result[0]*=1-chest;result[1]*=1-chest;
    const top = Array.from(result, (value, index) => ({ value, index })).sort((a,b) => b.value - a.value).slice(0,4);
    const total = top.reduce((sum, item) => sum + item.value, 0);
    for (let k = 0; k < 4; k++) { indices[i*4+k] = top[k].index; weights[i*4+k] = top[k].value / total; }
  }
  geometry.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(indices, 4));
  geometry.setAttribute('skinWeight', new THREE.Float32BufferAttribute(weights, 4));
  // A small, local smile raises the mouth corners. It is applied before skinning,
  // so it follows the existing head/jaw binding and never pulls the neck or eyes.
  const smileOffsets=new Float32Array(positions.count*3);
  for(let i=0;i<positions.count;i++) {
    const x=positions.getX(i),y=positions.getY(i),z=positions.getZ(i),ax=Math.abs(x);
    const corner=smooth(.045,.078,ax)*(1-smooth(.105,.13,ax))*smooth(.365,.39,y)*(1-smooth(.425,.45,y))*smooth(.235,.28,z)*(1-smooth(.38,.42,z))*(neckField.values[i]>.999?1:0);
    smileOffsets[i*3]=Math.sign(x)*.0045*corner;
    smileOffsets[i*3+1]=.007*corner;
    smileOffsets[i*3+2]=-.001*corner;
  }
  const smileTarget=new THREE.Float32BufferAttribute(smileOffsets,3);smileTarget.name='Laecheln';
  const smileIndex=geometry.morphAttributes.position?.length||0;
  geometry.morphAttributes.position=[...(geometry.morphAttributes.position||[]),smileTarget];
  geometry.morphTargetsRelative=true;
  const mesh = new THREE.SkinnedMesh(geometry, original.material);
  mesh.name = 'Drache_Originalform_Vorschau';
  mesh.userData.builder_module = 'complete';
  mesh.add(named.root);
  mesh.updateMatrixWorld(true);
  const skeleton = new THREE.Skeleton(bones);
  mesh.bind(skeleton);
  skeleton.update();
  // A neutral rig must preserve the original geometry, not just its bounds.
  let maxRestError = 0;
  const point = new THREE.Vector3(), rest = new THREE.Vector3();
  for (let i = 0; i < positions.count; i += 997) {
    rest.fromBufferAttribute(positions, i);
    point.copy(rest);
    mesh.applyBoneTransform(i, point);
    maxRestError = Math.max(maxRestError, point.distanceTo(rest));
  }
  if (maxRestError > .00001) throw new Error('Die neutrale Vorschau verändert die Originalform.');
  const group = new THREE.Group();
  group.add(mesh);
  // Small invisible touch volumes keep this schematic interaction responsive.
  // They follow the same bones, without raycasting a million detailed triangles.
  const hitTargets = [];
  const touchShape = new THREE.SphereGeometry(1, 12, 8);
  const touchMaterial = new THREE.MeshBasicMaterial({ visible: false });
  const touchAreas = [
    ['head', 'head', [0,.475,.285], [.14,.115,.115]],
    ['body', 'torso', [0,.29,.20], [.15,.14,.12]],
    ['legs', 'legLeft', [.095,.105,.215], [.09,.105,.115]],
    ['legs', 'legRight', [-.095,.105,.215], [.09,.105,.115]],
    ['wings', 'armLeft', [.22,.335,.15], [.13,.10,.115]],
    ['wings', 'armRight', [-.22,.335,.15], [.13,.10,.115]],
    ['body', 'root', [0,.08,-.12], [.08,.08,.29]],
  ];
  for (const [region, parent, position, radius] of touchAreas) {
    const target = new THREE.Mesh(touchShape, touchMaterial);
    target.position.set(...position).sub(pivots[parent]);
    target.scale.set(...radius);
    target.userData.interactionProxy = true;
    target.userData.region = region;
    named[parent].add(target);
    hitTargets.push(target);
  }
  const initial = Object.fromEntries(Object.entries(named).map(([name,bone]) => [name,bone.position.clone()]));
  const lookAtCamera = createCameraGaze(named.head);
  const neutralNeckRotation = new THREE.Quaternion();

  function update(time, mode, wink = 0, options = {}) {
    const mimic=options.face&&!options.reaction?options.face:null;
    mesh.morphTargetInfluences[smileIndex]=THREE.MathUtils.clamp(mimic?.smile||0,0,1);
    for (const [name, bone] of Object.entries(named)) { bone.rotation.set(0,0,0); bone.scale.set(1,1,1); bone.position.copy(initial[name]); }
    named.head.rotation.y = .10 * Math.sin(time * .85);
    named.head.rotation.x = .025 * Math.sin(time * 1.35);
    named.jaw.rotation.x = -.30;
    named.eyeLeft.rotation.y = .035 * Math.sin(time * 1.1);
    named.eyeRight.rotation.y = .035 * Math.sin(time * 1.1);
    named.eyeLeft.scale.y = 1 - .995 * wink;
    const greeting = Math.sin(Math.PI * THREE.MathUtils.clamp((time - .15) / 2.5, 0, 1)) ** 2;
    named.head.rotation.z = -.14 * greeting;
    named.head.rotation.x += .045 * greeting;
    // Breathing is a small visual chest motion in every configuration.
    // Arm/leg demonstrations remain separate, explicitly selected reactions.
    if(options.idle) {
      const breath=THREE.MathUtils.clamp(options.idle.breath,0,1);
      named.breath.scale.set(1+.025*breath,1+.025*breath,1+.05*breath);
      named.breath.position.y+=.007*breath;
      named.breath.position.z+=.002*breath;
    }
    if (mimic) {
      const face = mimic;
      named.head.rotation.set(face.pitch, face.yaw, face.roll);
      named.eyeLeft.scale.y = 1 - .995 * face.leftBlink;
      named.eyeRight.scale.y = 1 - .995 * face.rightBlink;
      named.jaw.rotation.x=-.38+.38*THREE.MathUtils.clamp(face.mouthOpen||0,0,1);
    }
    if (options.reaction) {
      const pose = options.reaction;
      named.head.rotation.set(pose.headX, pose.headY, pose.headZ);
      named.jaw.rotation.x = -.30 - pose.jawX*1.4;
      named.armLeft.rotation.z = pose.armL;
      named.armRight.rotation.z = pose.armR;
      named.handLeft.rotation.z = pose.handL;
      named.handRight.rotation.z = pose.handR;
      named.root.position.y = pose.rootY;
      named.legLeft.rotation.x = pose.legL;
      named.legRight.rotation.x = pose.legR;
      named.legLeft.position.copy(initial.legLeft);
      named.legRight.position.copy(initial.legRight);
      if (pose.leftBlink !== undefined) named.eyeLeft.scale.y = 1 - .995 * pose.leftBlink;
      if (pose.rightBlink !== undefined) named.eyeRight.scale.y = 1 - .995 * pose.rightBlink;
    }
    if (options.lookTarget) {
      const idle=options.idle||{};
      // Face motion is an offset around the viewing direction. Do not overwrite
      // it with the automatic camera gaze, as the previous update order did.
      const intent=mimic?{pitch:mimic.pitch,yaw:mimic.yaw,headDelay:.06}:idle;
      const eyeLead=lookAtCamera(options.lookTarget, options.delta || 0, named.head.rotation.z+(mimic?0:idle.roll||0),intent);
      named.eyeLeft.rotation.y = THREE.MathUtils.clamp((idle.eyeYaw||0)+(eyeLead?.yaw||0),-.23,.23);
      named.eyeRight.rotation.y = named.eyeLeft.rotation.y;
      named.eyeLeft.rotation.x = THREE.MathUtils.clamp((idle.eyePitch||0)+(eyeLead?.pitch||0),-.16,.16);
      named.eyeRight.rotation.x = named.eyeLeft.rotation.x;
    }
    if (options.speechMouth > 0) named.jaw.rotation.x = -.20 * THREE.MathUtils.clamp(options.speechMouth,0,1);
    if(options.speechPose?.active>.001) {
      const pose=options.speechPose,active=THREE.MathUtils.clamp(pose.active,0,1);
      // Quiet syllables need a visible opening too; full opening stays bounded.
      const opening=Math.sqrt(THREE.MathUtils.clamp(pose.open,0,1));
      named.jaw.rotation.x=-.30*(1-active)+active*(-.38+.38*opening);
      named.jaw.rotation.z=THREE.MathUtils.clamp(pose.side,-.008,.008)*active;
      named.jaw.scale.x=1+THREE.MathUtils.clamp(pose.width,-.018,.018)*active;
    }
    const blinkScale = mimic?1:1 - .995 * THREE.MathUtils.clamp(options.blink || 0,0,1);
    named.eyeLeft.scale.y = Math.min(named.eyeLeft.scale.y,blinkScale);
    named.eyeRight.scale.y = Math.min(named.eyeRight.scale.y,blinkScale);
    for(let step=1;step<neckSegments;step++) named['neckBlend'+step].quaternion.slerpQuaternions(neutralNeckRotation,named.head.quaternion,step/neckSegments);
    mesh.updateMatrixWorld(true);
    skeleton.update();
  }
  return { group, mesh, update, maxRestError, bones: bones.length, hitTargets, head: named.head, jaw:named.jaw, eyes:{left:named.eyeLeft,right:named.eyeRight}, get smile(){return mesh.morphTargetInfluences[smileIndex];}, neckField };
}
