let dotInterval = null;
const SVG_NS = 'http://www.w3.org/2000/svg';

function spawnWireDot() {
  const svg = document.getElementById('wire');
  const path = document.getElementById('wirePath');
  if (!svg || !path) return;

  const dot = document.createElementNS(SVG_NS, 'circle');
  dot.setAttribute('r', '6');
  dot.setAttribute('fill', '#00BFFF');
  dot.setAttribute('filter', 'url(#glow)');
  dot.style.filter = 'drop-shadow(0 0 6px #00BFFF)';

  const animateMotion = document.createElementNS(SVG_NS, 'animateMotion');
  animateMotion.setAttribute('dur', '1.2s');
  animateMotion.setAttribute('repeatCount', '1');
  animateMotion.setAttribute('path', path.getAttribute('d'));

  dot.appendChild(animateMotion);
  svg.appendChild(dot);

  animateMotion.addEventListener('endEvent', () => dot.remove());
  // Fallback in case endEvent doesn't fire
  setTimeout(() => dot.remove(), 1400);

  if (animateMotion.beginElement) {
    try { animateMotion.beginElement(); } catch (e) { /* ignore */ }
  }
}

function startWireAnimation() {
  stopWireAnimation();
  spawnWireDot();
  dotInterval = setInterval(spawnWireDot, 200);
}

function stopWireAnimation() {
  if (dotInterval) {
    clearInterval(dotInterval);
    dotInterval = null;
  }
  setTimeout(() => {
    document.querySelectorAll('#wire circle').forEach(d => d.remove());
  }, 1400);
}

function initWireAnimation() {
  // No-op init — animation is started/stopped by main.js
}

window.startWireAnimation = startWireAnimation;
window.stopWireAnimation = stopWireAnimation;
window.initWireAnimation = initWireAnimation;
