const state = {
  current: 'homepage',
  currentAudio: null,
};

function setState(newState) {
  state.current = newState;
  document.body.dataset.state = newState;
}

window.addEventListener('DOMContentLoaded', () => {
  initSpriteController();
  initPhoneController();
  initWireAnimation();
  initAudioVisualizer();
  initMicVisualizer();

  // Send button (text)
  document.getElementById('sendMsg').onclick = () => {
    const input = document.getElementById('msgInput');
    const text = input.value;
    input.value = '';
    handleSubmit(text);
    window.goToHomeScreen();
  };

  // Enter key in textarea (without shift)
  document.getElementById('msgInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      document.getElementById('sendMsg').click();
    }
  });

  // Voice confirm
  document.getElementById('confirmRecord').onclick = () => {
    const transcript = window.stopSpeechRecognition();
    window.goToHomeScreen();
    if (transcript) handleSubmit(transcript);
  };

  // Voice cancel
  document.getElementById('cancelRecord').onclick = () => {
    window.stopSpeechRecognition();
    window.goToHomeScreen();
  };
});

async function handleSubmit(text) {
  if (!text || !text.trim()) return;

  setState('loading');
  window.startWireAnimation();
  window.showThinkingBubble();

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text.trim() }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || `HTTP ${res.status}`);
    }

    const data = await res.json();

    window.stopWireAnimation();
    window.hideThinkingBubble();

    const displayText = window.transformVoiceToDisplay(data.text);
    window.showMikelSpeech(displayText);

    await playMikelAudio(data.audio);

    window.hideMikelSpeech();
    setState('homepage');
  } catch (err) {
    console.error('submit failed:', err);
    window.stopWireAnimation();
    window.hideThinkingBubble();
    window.showMikelSpeech('Listen mayte, the connection is down. Make no mistake about that.');
    setTimeout(() => {
      window.hideMikelSpeech();
      setState('homepage');
    }, 4000);
    setState('homepage');
  }
}

function playMikelAudio(base64) {
  return new Promise((resolve) => {
    const audio = new Audio(`data:audio/mp3;base64,${base64}`);
    state.currentAudio = audio;

    audio.addEventListener('canplay', () => {
      setState('speaking');
      window.attachAudioVisualizer(audio);
      audio.play().catch(err => {
        console.warn('audio play blocked:', err);
        resolve();
      });
    }, { once: true });

    audio.addEventListener('ended', resolve, { once: true });
    audio.addEventListener('error', () => {
      console.warn('audio error');
      resolve();
    }, { once: true });
  });
}
