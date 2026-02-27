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

const inhaleTime = 4000;
const holdTime = 7000;
const exhaleTime = 8000;

async function breathe() {
  while (true) {

    // INHALE (expand over 4 seconds)
    circle.textContent = "Inhale";
    circle.style.transition = `transform ${inhaleTime}ms ease-in-out`;
    circle.style.transform = "scale(1.6)";
    await sleep(inhaleTime);

    // HOLD (no movement)
    circle.textContent = "Hold";
    circle.style.transition = "none";
    await sleep(holdTime);

    // EXHALE (shrink over 8 seconds)
    circle.textContent = "Exhale";
    circle.style.transition = `transform ${exhaleTime}ms ease-in-out`;
    circle.style.transform = "scale(1)";
    await sleep(exhaleTime);
  }
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

breathe();
