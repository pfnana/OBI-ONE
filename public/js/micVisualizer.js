let micStream = null;
let micCtx = null;
let micRaf = null;

async function startMicVisualizer() {
  try {
    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (err) {
    console.warn('mic permission denied:', err);
    return;
  }

  micCtx = new (window.AudioContext || window.webkitAudioContext)();
  const source = micCtx.createMediaStreamSource(micStream);
  const analyser = micCtx.createAnalyser();
  analyser.fftSize = 64;
  source.connect(analyser);

  const bars = document.querySelectorAll('#micBars span');
  const data = new Uint8Array(analyser.frequencyBinCount);

  function draw() {
    analyser.getByteFrequencyData(data);
    bars.forEach((bar, i) => {
      const idx = Math.min(i * 4 + 2, data.length - 1);
      const value = data[idx] / 255;
      bar.style.height = `${14 + value * 70}px`;
    });
    micRaf = requestAnimationFrame(draw);
  }
  draw();
}

function stopMicVisualizer() {
  if (micRaf) cancelAnimationFrame(micRaf);
  micRaf = null;
  if (micStream) {
    micStream.getTracks().forEach(t => t.stop());
    micStream = null;
  }
  if (micCtx) {
    micCtx.close().catch(() => {});
    micCtx = null;
  }
  document.querySelectorAll('#micBars span').forEach(bar => {
    bar.style.height = '14px';
  });
}

function initMicVisualizer() {
  // No-op
}

window.startMicVisualizer = startMicVisualizer;
window.stopMicVisualizer = stopMicVisualizer;
window.initMicVisualizer = initMicVisualizer;
