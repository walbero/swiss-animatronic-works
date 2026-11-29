import { FaceLandmarker, FilesetResolver } from './vendor/mediapipe/vision_bundle.mjs';
import { faceSignals } from './face-signals.mjs';

let detector;
self.onmessage = async ({ data }) => {
  if (data.type === 'init') {
    try {
      const files = await FilesetResolver.forVisionTasks(new URL('./vendor/mediapipe/wasm', import.meta.url).href, true);
      detector = await FaceLandmarker.createFromOptions(files, {
        baseOptions: { modelAssetPath: new URL('./assets/vision/face_landmarker.task', import.meta.url).href, delegate: 'CPU' },
        runningMode: 'VIDEO', numFaces: 1, outputFaceBlendshapes: true,
      });
      self.postMessage({ type: 'ready' });
    } catch (error) { self.postMessage({ type: 'error', message: error.message }); }
  } else if (data.type === 'frame') {
    try {
      const result = detector.detectForVideo(data.image, data.time);
      self.postMessage({ type: 'face', value: faceSignals(result) });
    } catch (error) { self.postMessage({ type: 'error', message: error.message }); }
    finally { data.image.close(); }
  }
};
