// ===== YOUR DATA: edit these lists to match your own semester =====
const COURSES = [
  { code: "CS201", name: "Data Structures", credits: 6, teacher: "Dr. Berzins", room: "B-204", days: ["Mon", "Wed"], time: "10:00-11:30", color: "#3a4fd8" },
  { code: "MA210", name: "Linear Algebra", credits: 5, teacher: "Prof. Ozola", room: "A-101", days: ["Tue", "Thu"], time: "12:00-13:30", color: "#0e9f8e" },
  { code: "PH105", name: "Physics", credits: 4, teacher: "Dr. Kalnins", room: "Lab 3", days: ["Mon"], time: "14:00-15:30", color: "#d9822b" },
  { code: "EN150", name: "Academic Writing", credits: 3, teacher: "Ms. Eglite", room: "C-12", days: ["Wed"], time: "14:00-15:30", color: "#b83280" },
  { code: "ST220", name: "Statistics", credits: 5, teacher: "Dr. Liepa", room: "A-205", days: ["Tue", "Fri"], time: "09:00-10:30", color: "#2f855a" }
];
const EXAMS = [
  { course: "MA210", title: "Midterm", date: "2026-10-30" },
  { course: "CS201", title: "Midterm", date: "2026-11-06" },
  { course: "ST220", title: "Quiz 2", date: "2026-11-20" },
  { course: "PH105", title: "Lab test", date: "2026-12-04" }
];

// ===== SAMPLE DATA: delete any of it with the Delete buttons =====
const SAMPLE_TASKS = [
  { text: "Problem set 4 (CS201)", due: "2026-10-16", done: false },
  { text: "Read chapters 3 and 4 (EN150)", due: "2026-10-19", done: false },
  { text: "Lab report: pendulum (PH105)", due: "2026-10-22", done: false },
  { text: "Submit reading summary", due: "2026-10-09", done: true }
];
const SAMPLE_NOTES = [
  { title: "Big-O cheat sheet", text: "O(1) constant\nO(log n) binary search\nO(n) loop\nO(n log n) merge sort\nO(n^2) nested loops" },
  { title: "Eigenvalues", text: "1. Solve det(A - lambda I) = 0\n2. For each lambda, solve (A - lambda I)v = 0\nTip: the trace equals the sum of the eigenvalues." },
  { title: "Essay outline", text: "Hook\nThesis\nTwo body paragraphs\nCounter-argument\nConclusion" }
];
const SAMPLE_CARDS = [
  { q: "Time complexity of binary search?", a: "O(log n)" },
  { q: "What is an eigenvector?", a: "A vector v where Av = lambda v" },
  { q: "Define variance", a: "The average squared distance from the mean" },
  { q: "Newton's second law", a: "F = m * a" },
  { q: "What is opportunity cost?", a: "The value of the next best option you give up" }
];

// ===== HELPERS used by every page =====
function save(key, value) {
  try { localStorage.setItem("studyhub_" + key, JSON.stringify(value)); } catch (error) {}
}
function load(key, fallback) {
  try {
    const text = localStorage.getItem("studyhub_" + key);
    return text ? JSON.parse(text) : fallback;
  } catch (error) { return fallback; }
}
function safe(text) {                       // makes typed text safe to show on the page
  const box = document.createElement("div");
  box.textContent = text;
  return box.innerHTML;
}

// ===== DARK MODE =====
function setTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  document.getElementById("themeBtn").textContent = isDark ? "Light mode" : "Dark mode";
  save("dark", isDark);
}
setTheme(load("dark", matchMedia("(prefers-color-scheme: dark)").matches));
document.getElementById("themeBtn").onclick = function () {
  setTheme(!document.body.classList.contains("dark"));
};
