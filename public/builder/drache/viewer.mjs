import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { normalizeSelection, selectedMotion } from './catalog.mjs';
import { makePreviewRig } from './preview-rig.mjs';
import { reactionAt } from './reactions.mjs';
import { resolveTouch } from './touch-gestures.mjs';
import { winkClosure, blinkClosure } from './gaze.mjs';
import { createStrokeReplyCycle } from './stroke-replies.mjs';
import { createIdleMotion } from './idle-motion.mjs';

export function createDragonViewer(container, callbacks = {}) {
  const safeOriginal = !callbacks.useAnimatedModel;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x000000);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = .85;
  renderer.domElement.setAttribute('aria-label', 'Drachenmodell in 3D: mit Maus oder Finger drehen und zoomen');
  renderer.domElement.setAttribute('role', 'img');
  renderer.domElement.tabIndex = 0;
  container.prepend(renderer.domElement);
  const camera = new THREE.PerspectiveCamera(34, 1, .001, 20);
  camera.position.set(0, .35, 1.3);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = .08;
  controls.enablePan = false;
  controls.minDistance = .13;
  controls.maxDistance = 2.8;
  controls.minPolarAngle = .15;
  controls.maxPolarAngle = Math.PI * .83;
  controls.target.set(0, .3, 0);
  controls.addEventListener('change', () => { container.dataset.viewAzimuth = controls.getAzimuthalAngle().toFixed(3); });
  let lastInteraction=-Infinity,rotating=false;
  controls.addEventListener('start',()=>{rotating=true;lastInteraction=performance.now();});
  controls.addEventListener('end',()=>{rotating=false;lastInteraction=performance.now();});
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, .04);
  scene.environment = environment.texture;
  room.dispose();
  pmrem.dispose();
  scene.add(new THREE.HemisphereLight(0xfff0d3, 0x303b4b, .7));
  const key = new THREE.DirectionalLight(0xffe2ad, 1.8);
  key.position.set(-.6, 1.2, 1.5);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xd4e6ff, .6);
  fill.position.set(.8, .5, .7);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xe9c879, 1.0);
  rim.position.set(.2, .8, -.7);
  scene.add(rim);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(.45, 80), new THREE.MeshStandardMaterial({ color: 0x070909, roughness: .88, metalness: .12 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -.003;
  // A black stage keeps all attention on the selected character modules.
  const world = new THREE.Group();
  const character = new THREE.Group();
  world.add(character);
  scene.add(world);
  let model, mixer, action, platform, previewRig;
  let platformHeight = 0;
  let selection = normalizeSelection();
  let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ready = false;
  let currentMotion = 'Entdecken';
  let simulationTime = 0;
  let nextWink = 1.45;
  let winkStart = -100;
  let blinkStart = -100;
  let nextBlink = 3.8 + Math.random() * 1.5;
  const speechPose={active:0,open:0,width:0,side:0};
  const nextStrokeReply=createStrokeReplyCycle(),sampleIdle=createIdleMotion();
  let frame = 0;
  let greetingComplete = false;
  let face = null;
  let faceTime = 0;
  let reaction = null;
  let reactionMessage = '';
  const smoothedFace = { pitch: 0, yaw: 0, roll: 0, leftBlink: 0, rightBlink: 0, mouthOpen:0, smile:0 };
  const parts = [];
  const lids = [];
  const actions = new Map();
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const lookTarget = new THREE.Vector3();
  const headPosition = new THREE.Vector3();
  const headForward = new THREE.Vector3();
  let interactionMode = 'rotate';
  let gesture = null;
  container.dataset.ready = 'false';
  container.dataset.motion = currentMotion;
  container.dataset.interaction = interactionMode;

  const resize = new ResizeObserver(() => {
    const width = Math.max(1, renderer.domElement.clientWidth);
    const height = Math.max(1, renderer.domElement.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    if (ready) fit();
  });
  resize.observe(container);

  function play(name, restart = false) {
    if (safeOriginal) return;
    if (previewRig) { currentMotion = name; container.dataset.motion = name; return; }
    const next = actions.get(name);
    if (!next) return;
    if (next === action && !restart) return;
    if (action) action.fadeOut(.3);
    next.reset().setEffectiveWeight(1).setEffectiveTimeScale(1).fadeIn(.3).play();
    next.paused = paused;
    action = next;
    currentMotion = name;
    container.dataset.motion = name;
  }

  function fit() {
    if (!model) return;
    character.position.set(0, 0, 0);
    world.position.set(0, 0, 0);
    world.rotation.set(0, 0, 0);
    world.updateMatrixWorld(true);
    const bounds = new THREE.Box3();
    for (const part of parts) if (part.visible) {
      if (!part.geometry.boundingBox) part.geometry.computeBoundingBox();
      bounds.union(part.geometry.boundingBox.clone().applyMatrix4(part.matrixWorld));
    }
    if (bounds.isEmpty()) return;
    character.position.y = -bounds.min.y + (selection.platform && platform ? platformHeight : 0);
    bounds.translate(new THREE.Vector3(0, character.position.y, 0));
    if (selection.platform && platform) bounds.expandByObject(platform, true);
    const size = bounds.getSize(new THREE.Vector3());
    const target = bounds.getCenter(new THREE.Vector3());
    const vertical = size.y / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
    const horizontal = Math.max(size.x, size.z) / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect);
    const distance = Math.max(vertical, horizontal) * 1.43;
    const direction = camera.position.clone().sub(controls.target).normalize();
    if (!Number.isFinite(direction.x) || direction.lengthSq() < .1) direction.set(.08, .12, 1).normalize();
    controls.target.copy(target);
    camera.position.copy(target).addScaledVector(direction, distance);
    controls.minDistance = Math.max(.10, distance * .35);
    controls.maxDistance = Math.max(2, distance * 3);
    controls.update();
  }

  function setSelection(next) {
    const previousSelection = selection;
    selection = normalizeSelection(next);
    if (!model) return;
    // Anatomy is always complete. The options change mobility, never body visibility.
    for (const part of parts) part.visible = true;
    if (platform) platform.visible = selection.platform;
    container.dataset.visibleParts = ['head', 'torso', 'legs', selection.platform && platform && 'platform'].filter(Boolean).join(',');
    container.dataset.movingParts = ['head', selection.torso && 'torso', selection.legs && 'legs', selection.platform && platform && 'platform'].filter(Boolean).join(',');
    play(selectedMotion(selection), true);
    mixer?.update(0);
    fit();
    if (ready && greetingComplete) nextWink = simulationTime + .7;
    if (ready) {
      if (selection.platform && !previousSelection.platform) startReaction('platform');
      else if (selection.legs && !previousSelection.legs) startReaction('legs');
      else if (selection.torso && !previousSelection.torso) startReaction('torso');
      else if (Object.keys(selection).some(key => previousSelection[key] && !selection[key])) clearReaction();
    }
  }

  function clearReaction() { reaction = null; reactionMessage = ''; container.dataset.reaction = ''; callbacks.onMoment?.(null); }
  function startReaction(kind) {
    reaction = { kind, start: simulationTime, replyIndex:kind==='stroke'?nextStrokeReply():0 };
    reactionMessage = '';
    container.dataset.reaction = kind;
  }

  function hitFigure(event) {
    if (!ready || safeOriginal) return null;
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.set((event.clientX - rect.left) / rect.width * 2 - 1, 1 - (event.clientY - rect.top) / rect.height * 2);
    world.updateMatrixWorld(true);
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(previewRig?.hitTargets || [], false)[0];
    return hit?.object.userData.region || null;
  }
  function touch(kind, region = 'head') {
    if (!ready || safeOriginal) return;
    container.dataset.touchRegion = region;
    container.dataset.lastTouch = kind;
    startReaction(kind);
    // An explicit touch may play the short reaction even after pausing the idle loop.
    paused = false;
    callbacks.onPaused?.(false);
  }
  function cancelGesture() { gesture = null; container.classList.remove('is-touching'); }
  renderer.domElement.addEventListener('pointerdown', event => {
    if (interactionMode === 'rotate' || event.button !== 0 || !event.isPrimary) return;
    const region = hitFigure(event);
    if (!region) return;
    gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, distance: 0, start: performance.now(), region };
    renderer.domElement.setPointerCapture(event.pointerId);
    container.classList.add('is-touching');
    event.preventDefault();
  });
  renderer.domElement.addEventListener('pointermove', event => {
    if (!gesture || gesture.id !== event.pointerId) return;
    gesture.distance += Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y);
    gesture.x = event.clientX; gesture.y = event.clientY;
  });
  renderer.domElement.addEventListener('pointerup', event => {
    if (!gesture || gesture.id !== event.pointerId) return;
    const current = gesture;
    cancelGesture();
    const duration = performance.now() - current.start;
    const endHit = hitFigure(event);
    const kind = resolveTouch(interactionMode, { startHit: true, endHit: Boolean(endHit), distance: current.distance, duration });
    if (renderer.domElement.hasPointerCapture(event.pointerId)) renderer.domElement.releasePointerCapture(event.pointerId);
    if (kind) touch(kind, current.region);
  });
  renderer.domElement.addEventListener('pointercancel', cancelGesture);
  renderer.domElement.addEventListener('lostpointercapture', cancelGesture);
  window.addEventListener('blur', cancelGesture);
  renderer.domElement.addEventListener('keydown', event => {
    if (interactionMode === 'rotate' || !['Enter',' '].includes(event.key)) return;
    event.preventDefault(); touch(interactionMode);
  });

  const platformTask = new STLLoader().loadAsync(new URL('./assets/irobot-create3.stl',import.meta.url).href).then(geometry => {
    // The supplied Create 3 STEP uses Y as its thin/vertical axis.
    geometry.scale(.001, .001, .001);
    geometry.computeVertexNormals();
    geometry.computeBoundingBox();
    const bounds = geometry.boundingBox;
    const center = bounds.getCenter(new THREE.Vector3());
    geometry.translate(-center.x, -bounds.min.y, -center.z);
    platformHeight = bounds.max.y - bounds.min.y;
    platform = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: 0x252a2c, metalness: .18, roughness: .49 }));
    platform.name = 'iRobot_Create_3';
    // The model bounds include its tail; support the feet, not the bounds centre.
    platform.position.z = .245;
    platform.visible = selection.platform;
    world.add(platform);
    container.dataset.platformReady = 'true';
    callbacks.onPlatform?.(true);
    if (model) setSelection(selection);
    return true;
  }).catch(error => {
    console.warn('iRobot-Plattform noch nicht verfügbar:', error.message);
    container.dataset.platformReady = 'false';
    callbacks.onPlatform?.(false);
    return false;
  });

  const modelTask = new Promise((resolve, reject) => {
    new GLTFLoader().load(new URL('./assets/drache/drache.gltf',import.meta.url).href, resolve, progress => {
      if (progress.total) callbacks.onProgress?.(progress.loaded / progress.total);
    }, reject);
  }).then(gltf => {
    model = gltf.scene;
    if (!safeOriginal) {
      previewRig = makePreviewRig(model);
      model = previewRig.group;
      container.dataset.restError = previewRig.maxRestError.toExponential(2);
      container.dataset.previewBones = String(previewRig.bones);
    } else {
      const bounds = new THREE.Box3().setFromObject(model);
      const center = bounds.getCenter(new THREE.Vector3());
      const scale = .58 / (bounds.max.y - bounds.min.y);
      model.scale.multiplyScalar(scale);
      model.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale);
    }
    model.traverse(object => {
      if (!object.isMesh || object.userData.interactionProxy) return;
      parts.push(object);
      object.frustumCulled = false;
      if (object.isSkinnedMesh) {
        object.geometry.computeBoundingSphere();
        object.boundingSphere = object.geometry.boundingSphere.clone();
        object.boundingSphere.radius += .12;
        object.boundingBox = null;
      }
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      for (const material of materials) {
        material.envMapIntensity = .4;
        if (object.name.startsWith('Zwinkern_Lid')) material.side = THREE.DoubleSide;
      }
      if (object.morphTargetDictionary && 'Zwinkern' in object.morphTargetDictionary) lids.push(object);
    });
    character.add(model);
    mixer = new THREE.AnimationMixer(model);
    for (const clip of gltf.animations) {
      const name = ['Entdecken', 'Winken', 'Beine', 'Freude'].find(key => clip.name === key || clip.name.endsWith('|' + key) || clip.name.endsWith('_' + key));
      if (name) actions.set(name, mixer.clipAction(clip));
    }
    if (!safeOriginal && !previewRig && actions.size !== 4) throw new Error('Die vier Bewegungssequenzen fehlen im Modell.');
    setSelection(selection);
    ready = true;
    container.dataset.ready = 'true';
    container.dataset.clips = previewRig ? 'Entdecken,Winken,Beine,Freude' : [...actions.keys()].join(',');
    container.dataset.winkTargets = String(lids.length);
    callbacks.onReady?.({ paused, clips: [...actions.keys()], staticOriginal: safeOriginal });
    if (paused || safeOriginal) { greetingComplete = true; callbacks.onGreetingComplete?.(); }
    return true;
  }).catch(error => { callbacks.onError?.(error); return false; });

  let previous = performance.now();
  const animate = now => {
    const dt = Math.min(.05, Math.max(0, (now - previous) / 1000));
    previous = now;
    if (!paused && ready && document.visibilityState !== 'hidden') {
      simulationTime += dt;
      mixer.update(dt);
      if (simulationTime > nextWink) { winkStart = simulationTime; nextWink = Infinity; }
      if (simulationTime > nextBlink) { blinkStart = simulationTime; nextBlink = simulationTime + 3 + Math.random() * 3; }
      if (!greetingComplete && simulationTime >= 2.9) { greetingComplete = true; callbacks.onGreetingComplete?.(); }
      const driveTime=reaction?.kind==='platform'?simulationTime-reaction.start:0;
      const drive=selection.platform&&platform&&driveTime>0&&driveTime<3.4?Math.sin(Math.PI*driveTime/3.4)**2:0;
      world.position.x=.02*drive*Math.sin(driveTime*.8);
      world.position.z=.015*drive*(Math.cos(driveTime*.8)-1);
      world.rotation.y=.06*drive*Math.sin(driveTime*.7);
      if (frame++ % 15 === 0) container.dataset.animationTime = simulationTime.toFixed(2);
    }
    controls.update();
    if (ready && previewRig) {
      const amount = winkClosure(simulationTime - winkStart);
      const blink = blinkClosure(simulationTime - blinkStart);
      const mouthTarget=callbacks.sampleSpeech?.()||{active:0,open:0,width:0,side:0};
      for(const key of Object.keys(speechPose)) { speechPose[key]=THREE.MathUtils.lerp(speechPose[key],mouthTarget[key],Math.min(1,dt*24));if(Math.abs(speechPose[key])<.0001)speechPose[key]=0; }
      const faceActive = face && now - faceTime < 600;
      if (!paused) for (const key of Object.keys(smoothedFace)) smoothedFace[key] = THREE.MathUtils.lerp(smoothedFace[key], faceActive ? face[key]||0 : 0, Math.min(1, dt * (key.includes('Blink')?30:18)));
      const reactionPose = reaction && reactionAt(reaction.kind, simulationTime - reaction.start, selection.legs, selection.torso, reaction.replyIndex);
      if (reaction && !reactionPose) clearReaction();
      if (reactionPose && reactionPose.message !== reactionMessage) { reactionMessage = reactionPose.message; callbacks.onMoment?.(reactionPose); }
      camera.getWorldPosition(lookTarget);
      const idle=sampleIdle(simulationTime,{busy:rotating||now-lastInteraction<1500||Boolean(faceActive)||Boolean(reactionPose)||!greetingComplete});
      previewRig.update(simulationTime, currentMotion, amount, { torso:selection.torso, legs: selection.legs, face: faceActive ? smoothedFace : null, reaction: reactionPose, lookTarget, delta: dt, speechPose, blink, idle });
      previewRig.head.getWorldPosition(headPosition);
      previewRig.head.getWorldDirection(headForward);
      const direction = headPosition.subVectors(lookTarget, headPosition).normalize();
      container.dataset.gazeAlignment = headForward.dot(direction).toFixed(4);
      container.dataset.winkAmount = amount.toFixed(2);
      container.dataset.blinkAmount = blink.toFixed(2);
      container.dataset.speechMouth = speechPose.open.toFixed(3);
      container.dataset.jawAngle = previewRig.jaw.rotation.x.toFixed(3);
      container.dataset.mouthWidth = speechPose.width.toFixed(4);
      container.dataset.idleMoment = idle.kind;
      container.dataset.breath = idle.breath.toFixed(3);
      container.dataset.eyeYaw = previewRig.eyes.left.rotation.y.toFixed(3);
      container.dataset.headYaw = previewRig.head.rotation.y.toFixed(3);
      container.dataset.headPitch = previewRig.head.rotation.x.toFixed(3);
      container.dataset.faceTracking = String(Boolean(faceActive));
      container.dataset.faceMouth = (faceActive?smoothedFace.mouthOpen:0).toFixed(3);
      container.dataset.faceSmile = previewRig.smile.toFixed(3);
      container.dataset.eyeClosureLeft = (1-previewRig.eyes.left.scale.y).toFixed(3);
      container.dataset.eyeClosureRight = (1-previewRig.eyes.right.scale.y).toFixed(3);
      for (const lid of lids) lid.morphTargetInfluences[lid.morphTargetDictionary.Zwinkern] = amount;
    }
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  };
  requestAnimationFrame(animate);

  return {
    setSelection,
    setInteractionMode(mode) {
      if (!['rotate','stroke','pinch'].includes(mode)) return;
      cancelGesture(); interactionMode = mode;
      controls.enabled = mode === 'rotate';
      container.dataset.interaction = mode;
      renderer.domElement.setAttribute('aria-label', mode === 'rotate' ? 'Drachenmodell: ziehen zum Drehen, Scrollen zum Zoomen' : mode === 'stroke' ? 'Drache streicheln: mit gedrückter Maustaste über die Figur ziehen. Tastatur: Eingabe.' : 'Drache zwicken: Figur kurz anklicken. Tastatur: Eingabe.');
    },
    get ready() { return ready; },
    get platformReady() { return Boolean(platform); },
    setFace(value) { face = value; faceTime = performance.now(); },
    setPaused(value) { paused = Boolean(value); if (action) action.paused = paused; callbacks.onPaused?.(paused); },
    demo(kind) {
      if (!ready) return;
      if (kind === 'wink') { winkStart = simulationTime; nextWink = Infinity; }
      else if (kind === 'wave' && selection.torso) { play('Winken', true); startReaction('torso'); }
      else if (kind === 'legs' && selection.legs) { play('Beine', true); startReaction('legs'); }
      else if (kind === 'joy' && selection.platform && platform) { play('Freude', true); startReaction('platform'); }
      paused = false;
      if (action) action.paused = false;
      callbacks.onPaused?.(false);
    },
    loaded: Promise.all([modelTask, platformTask]),
  };
}
