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

let tasks = [];

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");

function renderTasks() {
  taskList.innerHTML = "";
  const pending = tasks.filter((t) => !t.done).length;
  taskCount.textContent = `${pending} pending`;

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = `task-item${task.done ? " done" : ""}`;

    const label = document.createElement("label");
    label.className = "task-label";

    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = task.done;
    cb.addEventListener("change", () => toggleTask(task.id));

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text;

    const del = document.createElement("button");
    del.className = "delete-btn";
    del.textContent = "Remove";
    del.addEventListener("click", () => deleteTask(task.id));

    label.append(cb, span);
    li.append(label, del);
    taskList.appendChild(li);
  });
}

function addTask(text) {
  const clean = text.trim();
  if (!clean) return;
  tasks.unshift({ id: Date.now(), text: clean, done: false });
  console.log("added task:", clean);
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
  renderTasks();
}

function deleteTask(id) {
  console.log("deleting task id:", id);
  tasks = tasks.filter((t) => t.id !== id);
  renderTasks();
}

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  addTask(taskInput.value);
  taskInput.value = "";
});

renderTasks();
