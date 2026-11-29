// The only getUserMedia call is inside start(), invoked by the visitor's Yes button.
export function createCameraSession(video, callbacks = {}, dependencies = {}) {
  const media = dependencies.media || globalThis.navigator?.mediaDevices;
  const makeWorker = dependencies.makeWorker || (() => new Worker(new URL('./face-worker.mjs', import.meta.url), { type: 'module' }));
  const makeBitmap = dependencies.makeBitmap || globalThis.createImageBitmap?.bind(globalThis);
  const raf = dependencies.raf || globalThis.requestAnimationFrame?.bind(globalThis);
  const cancel = dependencies.cancel || globalThis.cancelAnimationFrame?.bind(globalThis);
  let stream, worker, frameId, cancelWait;
  let generation = 0, active = false, pending = false, busy = false;
  let visible = globalThis.document?.visibilityState !== 'hidden';
  let lastFrame = 0, lastVideoTime = -1, lastResult = 0;
  const notify = (state, issue) => callbacks.onState?.(state, issue);
  const stopTracks = target => target?.getTracks().forEach(track => track.stop());

  function cleanup() {
    active = false; pending = false; busy = false;
    cancel?.(frameId);
    cancelWait?.(); cancelWait = null;
    worker?.terminate(); worker = null;
    stopTracks(stream); stream = null;
    video.pause(); video.srcObject = null;
    callbacks.onFace?.(null);
  }

  function stop(state = 'stopped') { generation++; cleanup(); notify(state); }

  function waitFor(promise, milliseconds, name) {
    let timer, cancel;
    const waiting = new Promise((resolve, reject) => {
      cancel = () => reject(Object.assign(new Error('cancelled'), { name: 'AbortError' }));
      cancelWait = cancel;
      timer = setTimeout(() => reject(Object.assign(new Error(name), { name })), milliseconds);
      Promise.resolve(promise).then(resolve, reject);
    });
    return waiting.finally(() => { clearTimeout(timer); if (cancelWait === cancel) cancelWait = null; });
  }

  function fail(error, stage) {
    let state;
    if (stage === 'requesting') state = error.name === 'NotAllowedError' || error.name === 'SecurityError' ? 'denied' : error.name === 'NotFoundError' ? 'missing' : error.name === 'NotReadableError' ? 'occupied' : 'device-error';
    else state = stage === 'starting' ? 'preview-error' : stage === 'frames' ? 'no-frames' : 'processing-error';
    generation++; cleanup();
    notify(state, { name: error.name || 'Error', stage, detail: String(error.message || '').slice(0, 280) });
  }

  function capture(now) {
    if (!active) return;
    frameId = raf(capture);
    if (!visible) { lastResult = now; return; }
    if (now - lastResult > 8000) { fail(Object.assign(new Error('Kein Kamerabild oder keine Antwort der Verarbeitung.'), { name: 'FrameTimeout' }), 'frames'); return; }
    if (busy || now - lastFrame < 100 || video.readyState < 2 || video.currentTime === lastVideoTime) return;
    busy = true; lastFrame = now; lastVideoTime = video.currentTime;
    const token = generation;
    const targetWorker = worker;
    callbacks.onPreview?.(video);
    makeBitmap(video, { resizeWidth: 320, resizeHeight: 240, resizeQuality: 'low' }).then(image => {
      if (token !== generation || !active) { image.close(); return; }
      targetWorker.postMessage({ type: 'frame', image, time: now }, [image]);
    }).catch(error => { if (token === generation) fail(error, 'frames'); });
  }

  async function start() {
    if (active || pending) return;
    if (!media?.getUserMedia || !makeBitmap || !raf) { notify('unsupported'); return; }
    const token = ++generation;
    let stage = 'requesting';
    pending = true; notify('requesting');
    try {
      // Let the camera driver choose its native capture mode. Resizing happens
      // only after capture, when a frame is sent to the face-processing worker.
      const requested = await media.getUserMedia({ audio: false, video: true });
      if (token !== generation) { stopTracks(requested); return; }
      stream = requested;
      stream.getTracks().forEach(track => track.addEventListener?.('ended', () => { if (token === generation) stop(); }));
      stage = 'starting'; notify('starting');
      video.muted = true; video.playsInline = true;
      video.srcObject = stream;
      await waitFor(video.play(), 12000, 'VideoStartTimeout');
      if (token !== generation) return;
      stage = 'processing'; notify('loading');
      worker = makeWorker();
      const workerReady = new Promise((resolve, reject) => {
        worker.onerror = () => { if (token === generation) { const error = new Error('Die lokale Kameraverarbeitung konnte nicht ausgeführt werden.'); if (active) fail(error, 'processing'); else reject(error); } };
        worker.onmessage = ({ data }) => {
          if (token !== generation) return;
          if (data.type === 'ready') resolve();
          if (data.type === 'face') { busy = false; lastResult = performance.now(); callbacks.onFace?.(data.value); notify(data.value ? 'active' : 'searching'); }
          if (data.type === 'error') { const error = new Error(data.message || 'Die lokale Gesichtserkennung konnte nicht starten.'); if (active) fail(error, 'processing'); else reject(error); }
        };
        worker.postMessage({ type: 'init' });
      });
      await waitFor(workerReady, 20000, 'ProcessingTimeout');
      if (token !== generation) return;
      pending = false; active = true; busy = false; lastFrame = 0; lastVideoTime = -1;
      lastResult = performance.now();
      notify('searching');
      frameId = raf(capture);
    } catch (error) {
      if (token !== generation) return;
      fail(error, stage);
    }
  }
  return {
    start, stop,
    setVisible(value) { visible = Boolean(value); lastResult = performance.now(); lastFrame = 0; },
    get active() { return active; }, get pending() { return pending; },
  };
}
