const GRADE_POINTS = { "A": 4, "A-": 3.7, "B+": 3.3, "B": 3, "B-": 2.7, "C+": 2.3, "C": 2, "D": 1, "F": 0 };
let grades = load("grades", { CS201: "A-", MA210: "B+", PH105: "A" });

// Show one card for each course
function showCourses() {
  let html = "";
  for (const c of COURSES) {
    html += `<div class="card" style="border-left: 5px solid ${c.color}">
      <b>${c.code}</b> ${c.name}<br>
      <span class="grey">${c.credits} credits · ${c.teacher} · Room ${c.room}<br>${c.days.join(", ")} at ${c.time}</span></div>`;
  }
  document.getElementById("courseList").innerHTML = html;
}

// Show one grade picker for each course
function showGradeRows() {
  let html = "";
  for (const c of COURSES) {
    let options = `<option value="">Not graded</option>`;
    for (const grade in GRADE_POINTS) {
      const selected = grades[c.code] === grade ? "selected" : "";
      options += `<option ${selected}>${grade}</option>`;
    }
    html += `<div class="item"><span><b>${c.code}</b> ${c.name} <small class="grey">(${c.credits} credits)</small></span>
      <select onchange="setGrade('${c.code}', this.value)">${options}</select></div>`;
  }
  document.getElementById("gradeRows").innerHTML = html;
}

function setGrade(code, grade) {
  grades[code] = grade;
  save("grades", grades);
  showGpa();
}

// GPA = total (points x credits) divided by total credits
function showGpa() {
  let points = 0;
  let credits = 0;
  for (const c of COURSES) {
    const grade = grades[c.code];
    if (grade) {
      points += GRADE_POINTS[grade] * c.credits;
      credits += c.credits;
    }
  }
  document.getElementById("gpa").textContent = credits ? (points / credits).toFixed(2) : "0.00";
}

showCourses();
showGradeRows();
showGpa();
