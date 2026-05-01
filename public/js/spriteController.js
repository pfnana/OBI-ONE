function showThinkingBubble() {
  document.getElementById('thinkingBubble').classList.remove('hidden');
}

function hideThinkingBubble() {
  document.getElementById('thinkingBubble').classList.add('hidden');
}

function showMikelSpeech(text) {
  const el = document.getElementById('mikelSpeech');
  el.textContent = text;
  el.classList.remove('hidden');
}

function hideMikelSpeech() {
  document.getElementById('mikelSpeech').classList.add('hidden');
}

function initSpriteController() {
  // No init logic needed — sprite reacts to body[data-state] via CSS.
}

window.showThinkingBubble = showThinkingBubble;
window.hideThinkingBubble = hideThinkingBubble;
window.showMikelSpeech = showMikelSpeech;
window.hideMikelSpeech = hideMikelSpeech;
window.initSpriteController = initSpriteController;
