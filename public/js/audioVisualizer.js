let audioCtx = null;
let analyser = null;
let rafId = null;
let connectedAudio = null;

function attachAudioVisualizer(audioElement) {
  if (!audioElement) return;

  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }

  // Each <audio> can only be connected once per AudioContext
  if (connectedAudio !== audioElement) {
    try {
      const source = audioCtx.createMediaElementSource(audioElement);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);
      analyser.connect(audioCtx.destination);
      connectedAudio = audioElement;
    } catch (err) {
      console.warn('audio visualizer attach failed:', err);
      return;
    }
  }

  if (audioCtx.state === 'suspended') audioCtx.resume();

  const dots = document.querySelectorAll('#audioDots .dot');
  const data = new Uint8Array(analyser.frequencyBinCount);

  function draw() {
    analyser.getByteFrequencyData(data);
    dots.forEach((dot, i) => {
      const idx = Math.min(i * 4 + 2, data.length - 1);
      const value = data[idx] / 255;
      const scale = 1 + value * 1.6;
      dot.style.transform = `scale(${scale})`;
    });
    rafId = requestAnimationFrame(draw);
  }
  draw();

  const stop = () => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    dots.forEach(d => { d.style.transform = 'scale(1)'; });
    audioElement.removeEventListener('ended', stop);
    audioElement.removeEventListener('pause', stop);
  };
  audioElement.addEventListener('ended', stop);
  audioElement.addEventListener('pause', stop);
}

function initAudioVisualizer() {
  // Lazy — context created on first attach (autoplay policy)
}

window.attachAudioVisualizer = attachAudioVisualizer;
window.initAudioVisualizer = initAudioVisualizer;
