let recognition = null;
let currentTranscript = '';

function startSpeechRecognition() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    alert('Speech recognition not supported in this browser. Please use Chrome.');
    return;
  }

  currentTranscript = '';
  recognition = new SR();
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = 'en-US';

  recognition.onresult = (event) => {
    let transcript = '';
    for (let i = 0; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript + ' ';
    }
    currentTranscript = transcript.trim();
  };

  recognition.onerror = (e) => console.warn('speech recognition error:', e.error);

  try {
    recognition.start();
  } catch (err) {
    console.warn('recognition.start failed:', err);
  }

  if (window.startMicVisualizer) window.startMicVisualizer();
}

function stopSpeechRecognition() {
  if (recognition) {
    try { recognition.stop(); } catch (e) { /* ignore */ }
    recognition = null;
  }
  if (window.stopMicVisualizer) window.stopMicVisualizer();
  return currentTranscript.trim();
}

window.startSpeechRecognition = startSpeechRecognition;
window.stopSpeechRecognition = stopSpeechRecognition;
