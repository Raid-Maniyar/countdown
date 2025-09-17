// --- Modal ---
const modal = document.getElementById("welcomeBox");

function dismissModal() {
  modal.classList.add("hidden");
}

setTimeout(() => {
  modal.classList.remove("hidden");
}, 3000);

// --- Quotes ---
const quotesList = [
  "🌟 Push yourself, because no one else will do it for you.",
  "💪 The harder you work, the greater the reward.",
  "🔥 Success isn’t final, failure isn’t fatal. Keep going.",
  "⏰ Don’t watch the clock; do what it does. Keep moving.",
  "🚀 Great things never come from comfort zones."
];

let currentIndex = 0;
const quoteEl = document.getElementById("quoteBox");
quoteEl.textContent = quotesList[currentIndex];

function rotateQuotes() {
  currentIndex = (currentIndex + 1) % quotesList.length;
  quoteEl.textContent = quotesList[currentIndex];
}

setInterval(rotateQuotes, 5000);

function showNext() {
  currentIndex = (currentIndex + 1) % quotesList.length;
  quoteEl.textContent = quotesList[currentIndex];
}

function showPrev() {
  currentIndex = (currentIndex - 1 + quotesList.length) % quotesList.length;
  quoteEl.textContent = quotesList[currentIndex];
}

// --- Countdown ---
const eventDate = new Date("Jan 1, 2026 00:00:00").getTime();
let timerRef = null;

function renderCountdown() {
  const now = Date.now();
  const gap = eventDate - now;

  if (gap <= 0) {
    document.getElementById("timer").textContent = "🎉 Happy New Year 2026!";
    clearInterval(timerRef);
    return;
  }

  const days = Math.floor(gap / (1000 * 60 * 60 * 24));
  const hrs = Math.floor((gap % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((gap % (1000 * 60 * 60)) / (1000 * 60));
  const secs = Math.floor((gap % (1000 * 60)) / 1000);

  document.getElementById("timer").textContent =
    `${days}d ${hrs}h ${mins}m ${secs}s`;
}

function beginCountdown() {
  if (!timerRef) {
    renderCountdown();
    timerRef = setInterval(renderCountdown, 1000);
  }
}

function haltCountdown() {
  clearInterval(timerRef);
  timerRef = null;
}
