const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function showOverview() {
  const today = dayNames[new Date().getDay()];

  // Today's classes
  let todayHtml = "";
  let classCount = 0;
  const sorted = COURSES.slice().sort(function (a, b) { return a.time.localeCompare(b.time); });
  for (const c of sorted) {
    if (c.days.includes(today)) {
      todayHtml += `<li class="item" style="border-left: 5px solid ${c.color}"><span><b>${c.code}</b> ${c.name}<br><small class="grey">${c.time} · ${c.room}</small></span></li>`;
      classCount++;
    }
  }
  document.getElementById("todayList").innerHTML = todayHtml || "<li class='grey'>No classes today.</li>";
  document.getElementById("classCount").textContent = classCount;

  // Open tasks
  const tasks = load("tasks", SAMPLE_TASKS);
  document.getElementById("taskCount").textContent = tasks.filter(function (t) { return !t.done; }).length;

  // Upcoming exams (with days left)
  let examHtml = "";
  let nextExam = "-";
  for (const e of EXAMS) {
    const daysLeft = Math.ceil((new Date(e.date + "T23:59:59") - new Date()) / 86400000);
    if (daysLeft < 0) continue;
    if (nextExam === "-") nextExam = daysLeft + " days";
    examHtml += `<li class="item"><span><b>${e.course}</b> ${e.title}<br><small class="grey">${e.date}</small></span><b>${daysLeft} days</b></li>`;
  }
  document.getElementById("examList").innerHTML = examHtml || "<li class='grey'>No upcoming exams.</li>";
  document.getElementById("examDays").textContent = nextExam;

  // Weekly timetable
  let weekHtml = "";
  for (const day of ["Mon", "Tue", "Wed", "Thu", "Fri"]) {
    weekHtml += `<div class="card"><b>${day}</b>`;
    for (const c of sorted) {
      if (c.days.includes(day)) {
        weekHtml += `<div style="border-left: 4px solid ${c.color}; padding-left: 8px; margin-top: 8px"><b>${c.code}</b><br><small class="grey">${c.time} · ${c.room}</small></div>`;
      }
    }
    weekHtml += "</div>";
  }
  document.getElementById("week").innerHTML = weekHtml;
}

showOverview();
