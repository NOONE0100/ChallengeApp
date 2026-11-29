const MODES = {
  focus: 25 * 60,
  short: 5 * 60,
  long: 15 * 60,
};

let currentMode = "focus";
let remaining = MODES[currentMode];
let timerId = null;

const timeDisplay = document.getElementById("time-display");
const progressBar = document.getElementById("progress-bar");
const toggleBtn = document.getElementById("toggle-btn");
const resetBtn = document.getElementById("reset-btn");
const tabs = document.querySelectorAll(".tab");

function formatTime(secs) {
  const m = String(Math.floor(secs / 60)).padStart(2, "0");
  const s = String(secs % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function renderTimer() {
  const formatted = formatTime(remaining);
  timeDisplay.textContent = formatted;
  document.title = `${formatted} - FocusBoard`;

  const total = MODES[currentMode];
  const pct = ((total - remaining) / total) * 100;
  progressBar.style.width = `${pct}%`;
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
  toggleBtn.textContent = "Start";
}

function toggleTimer() {
  if (timerId) {
    stopTimer();
    return;
  }
  toggleBtn.textContent = "Pause";
  timerId = setInterval(() => {
    if (remaining > 0) {
      remaining -= 1;
      renderTimer();
    } else {
      stopTimer();
    }
  }, 1000);
}

function resetTimer() {
  stopTimer();
  remaining = MODES[currentMode];
  renderTimer();
}

function switchMode(mode) {
  currentMode = mode;
  tabs.forEach((t) => t.classList.toggle("active", t.dataset.mode === mode));
  resetTimer();
}

toggleBtn.addEventListener("click", toggleTimer);
resetBtn.addEventListener("click", resetTimer);
tabs.forEach((tab) => {
  tab.addEventListener("click", () => switchMode(tab.dataset.mode));
});

renderTimer();
