// Quotes
const quotes = [
  "Take it slow, you've got this.",
  "Breathe in peace, breathe out stress.",
  "Calm mind, strong heart.",
  "One step at a time.",
  "Your breath is your anchor.",
  "Let go of what you cannot control."
];
const quoteElem = document.getElementById('quote');
setInterval(() => {
  quoteElem.textContent = quotes[Math.floor(Math.random() * quotes.length)];
}, 10000);

// Breathing Circle 4-7-8
const circle = document.getElementById('circle');
const phases = [
  { text: 'Inhale', duration: 4000, scale: 1.5 },
  { text: 'Hold', duration: 7000, scale: 1.5 },
  { text: 'Exhale', duration: 8000, scale: 1 }
];
let phaseIndex = 0;
function nextPhase() {
  const phase = phases[phaseIndex];
  circle.textContent = phase.text;
  circle.style.transform = `scale(${phase.scale})`;
  setTimeout(() => {
    phaseIndex = (phaseIndex + 1) % phases.length;
    nextPhase();
  }, phase.duration);
}
nextPhase();

// Calm Sound
const calmSound = document.getElementById('calmSound');
let soundOn = false;
function toggleSound() {
  if (soundOn) { calmSound.pause(); soundOn = false; }
  else { calmSound.play(); soundOn = true; }
}

// Register service worker for offline
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js')
    .then(() => console.log('Service Worker registered!'))
    .catch(err => console.log('Service Worker failed:', err));
}
