// ===== TASKS =====
let tasks = load("tasks", SAMPLE_TASKS);

function showTasks() {
  let html = "";
  for (let i = 0; i < tasks.length; i++) {
    const t = tasks[i];
    html += `<li class="item ${t.done ? "done" : ""}">
      <input type="checkbox" ${t.done ? "checked" : ""} onchange="toggleTask(${i})">
      <span>${safe(t.text)} <small class="grey">${t.due ? "due " + t.due : ""}</small></span>
      <button onclick="deleteTask(${i})">Delete</button></li>`;
  }
  document.getElementById("taskList").innerHTML = html || "<li class='grey'>No tasks yet. Add one above.</li>";
  save("tasks", tasks);
}

function addTask() {
  const text = document.getElementById("taskText").value.trim();
  if (text === "") return false;
  tasks.push({ text: text, due: document.getElementById("taskDate").value, done: false });
  document.getElementById("taskText").value = "";
  document.getElementById("taskDate").value = "";
  showTasks();
  return false;                              // stops the form from reloading the page
}
function toggleTask(i) { tasks[i].done = !tasks[i].done; showTasks(); }
function deleteTask(i) { tasks.splice(i, 1); showTasks(); }

// ===== FOCUS TIMER =====
let modeSeconds = 25 * 60;                   // length of the chosen mode
let secondsLeft = modeSeconds;
let timer = null;                            // null means the timer is not running
let sessions = load("sessions", { date: "", count: 0 });
if (sessions.date !== new Date().toDateString()) sessions = { date: new Date().toDateString(), count: 0 };

function showTime() {
  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");
  document.getElementById("clock").textContent = minutes + ":" + seconds;
  document.getElementById("sessions").textContent = sessions.count;
}

function stopTimer() {
  clearInterval(timer);
  timer = null;
  document.getElementById("startBtn").textContent = "Start";
}

function startPause() {
  if (timer) { stopTimer(); return; }        // already running, so pause
  document.getElementById("startBtn").textContent = "Pause";
  timer = setInterval(function () {
    secondsLeft--;
    if (secondsLeft <= 0) {
      secondsLeft = 0;
      stopTimer();
      if (modeSeconds === 25 * 60) {         // only focus sessions are counted
        sessions.count++;
        save("sessions", sessions);
      }
    }
    showTime();
  }, 1000);
}

function setMode(minutes) {
  stopTimer();
  modeSeconds = minutes * 60;
  secondsLeft = modeSeconds;
  showTime();
}
function resetTimer() { setMode(modeSeconds / 60); }

showTasks();
showTime();
