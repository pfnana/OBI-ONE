function goToScreen(name) {
  document.querySelectorAll('[data-screen]').forEach(s => s.classList.remove('active'));
  const target = document.querySelector(`[data-screen="${name}"]`);
  if (target) target.classList.add('active');
}

function initPhoneController() {
  document.getElementById('openMessages').onclick = () => {
    goToScreen('messages');
    document.body.dataset.state = 'messaging';
    setTimeout(() => document.getElementById('msgInput').focus(), 50);
  };

  document.getElementById('openPhone').onclick = () => {
    goToScreen('phone');
    document.body.dataset.state = 'recording';
    if (window.startSpeechRecognition) window.startSpeechRecognition();
  };

  document.getElementById('msgBack').onclick = () => {
    goToScreen('home');
    document.body.dataset.state = 'homepage';
  };
}

window.goToScreen = goToScreen;
window.goToHomeScreen = () => {
  goToScreen('home');
  document.body.dataset.state = 'homepage';
};
window.initPhoneController = initPhoneController;
