const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = s => { const [a, b, c] = s.split('-'); return new Date(+a, b - 1, +c); };
const fmt = (s, o = { weekday: 'short', day: 'numeric', month: 'short' }) => parse(s).toLocaleDateString('en-GB', o);
const TODAY = iso(new Date());
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const SEM = { name: 'Autumn 2026', start: '2026-09-07', end: '2026-12-18' };
const HOLIDAYS = ['2026-11-18'];
// slots: [weekday (1 = Mon), start, end]
const COURSES = [
  { id: 'CS201', name: 'Data Structures and Algorithms', cr: 6, lec: 'Dr. A. Berzins', room: 'B-204', color: '#3a4fd8', slots: [[1, '10:00', '11:30'], [3, '10:00', '11:30']] },
  { id: 'MA210', name: 'Linear Algebra', cr: 5, lec: 'Prof. I. Ozola', room: 'A-101', color: '#0e9f8e', slots: [[2, '12:00', '13:30'], [4, '12:00', '13:30']] },
  { id: 'PH105', name: 'Physics for Engineers', cr: 4, lec: 'Dr. M. Kalnins', room: 'Lab 3', color: '#d9822b', slots: [[1, '14:00', '15:30']] },
  { id: 'EN150', name: 'Academic Writing', cr: 3, lec: 'Ms. L. Eglite', room: 'C-12', color: '#b83280', slots: [[3, '14:00', '15:30']] },
  { id: 'ST220', name: 'Probability and Statistics', cr: 5, lec: 'Dr. R. Liepa', room: 'A-205', color: '#2f855a', slots: [[2, '09:00', '10:30'], [5, '09:00', '10:30']] },
  { id: 'EC101', name: 'Introduction to Economics', cr: 3, lec: 'Prof. S. Vitols', room: 'D-301', color: '#6b46c1', slots: [[4, '15:00', '16:30']] }
];
const EXAMS = [
  { c: 'MA210', d: '2026-10-30', t: '09:00', n: 'Midterm exam' }, { c: 'CS201', d: '2026-11-06', t: '10:00', n: 'Midterm exam' },
  { c: 'ST220', d: '2026-11-20', t: '09:00', n: 'Quiz 2' }, { c: 'PH105', d: '2026-12-04', t: '14:00', n: 'Lab test' },
  { c: 'EC101', d: '2026-12-11', t: '15:00', n: 'Essay due' }, { c: 'EN150', d: '2026-12-16', t: '14:00', n: 'Final portfolio' }
];

const cget = id => COURSES.find(c => c.id === id) || { name: 'Personal', color: '#667085', room: '' };
const LECTURES = (() => {
  const out = [];
  for (let d = parse(SEM.start); iso(d) <= SEM.end; d.setDate(d.getDate() + 1)) {
    const s = iso(d); if (HOLIDAYS.includes(s)) continue;
    COURSES.forEach(c => c.slots.forEach(([w, a, b]) => { if (d.getDay() === w) out.push({ d: s, c: c.id, k: 'lecture', n: 'Lecture', a, b, room: c.room }); }));
  }
  return out;
})();
const allEvents = () => [...LECTURES, ...EXAMS.map(e => ({ d: e.d, c: e.c, k: 'exam', n: e.n, a: e.t, b: '', room: cget(e.c).room })), ...dget('events')]
  .sort((x, y) => (x.d + x.a).localeCompare(y.d + y.a));
const evLi = (e, showDate) => `<li style="border-left:4px solid ${cget(e.c).color}"><div class="grow"><div class="t">${esc(e.c ? e.c + ' · ' : '')}${esc(e.n)}</div>
  <div class="muted">${showDate ? fmt(e.d) + ' · ' : ''}${e.a || 'All day'}${e.b ? '–' + e.b : ''}${e.room ? ' · ' + esc(e.room) : ''}</div></div>
  ${e.id ? `<button class="x" data-del="${e.id}" aria-label="Delete event">✕</button>` : ''}</li>`;

/* ---------- Sample data (clear it any time in Settings) ---------- */
const rel = n => { const d = new Date(); d.setDate(d.getDate() - n); return iso(d); };
const AGO = n => Date.now() - n * 864e5;
const SEED_TASKS = [
  { id: 't1', text: 'Problem set 4: sorting algorithms', due: '2026-10-16', pri: 'High', course: 'CS201', done: false },
  { id: 't2', text: 'Read chapters 3 and 4', due: '2026-10-19', pri: 'Normal', course: 'EN150', done: false },
  { id: 't3', text: 'Lab report: pendulum', due: '2026-10-22', pri: 'Normal', course: 'PH105', done: false },
  { id: 't4', text: 'Revise for the linear algebra midterm', due: '2026-10-28', pri: 'High', course: 'MA210', done: false },
  { id: 't5', text: 'Statistics homework 3', due: '2026-10-14', pri: 'Normal', course: 'ST220', done: false },
  { id: 't6', text: 'Submit economics reading summary', due: '2026-10-09', pri: 'Low', course: 'EC101', done: true }
];
const SEED_EVENTS = [
  { id: 'e1', d: '2026-10-14', c: '', k: 'custom', n: 'Study group in the library', a: '17:00', b: '18:30', room: 'Library' },
  { id: 'e2', d: '2026-10-21', c: '', k: 'custom', n: 'Career fair', a: '11:00', b: '15:00', room: 'Main hall' },
  { id: 'e3', d: '2026-11-02', c: '', k: 'custom', n: 'Scholarship application deadline', a: '', b: '', room: '' }
];
const SEED_NOTES = [
  { id: 'n1', title: 'Big-O cheat sheet', course: 'CS201', pin: true, t: AGO(1), html: '<h3>Common growth rates</h3><ul><li>O(1): constant, like an array lookup</li><li>O(log n): binary search</li><li>O(n log n): merge sort, heap sort</li><li>O(n²): nested loops, bubble sort</li></ul><div>Remember: <mark>drop constants and lower-order terms</mark>.</div><h3>To revise</h3><div class="todo"><input type="checkbox" checked>&nbsp;Master theorem</div><div class="todo"><input type="checkbox">&nbsp;Recurrence relations</div><div class="todo"><input type="checkbox">&nbsp;Amortised analysis</div>' },
  { id: 'n2', title: 'Eigenvalues: lecture 6', course: 'MA210', pin: false, t: AGO(2), html: '<h3>Finding eigenvalues</h3><ol><li>Write <b>det(A − λI) = 0</b></li><li>Solve the characteristic polynomial for λ</li><li>For each λ, solve (A − λI)v = 0 to get the eigenvector</li></ol><div><i>Tip from the lecturer:</i> <mark>the trace equals the sum of the eigenvalues</mark>, so use it to check your answers.</div>' },
  { id: 'n3', title: 'Pendulum lab prep', course: 'PH105', pin: false, t: AGO(4), html: '<h3>Bring</h3><div class="todo"><input type="checkbox" checked>&nbsp;Lab coat</div><div class="todo"><input type="checkbox">&nbsp;Calculator</div><div class="todo"><input type="checkbox">&nbsp;Printed worksheet</div><h3>Idea</h3><div>Period depends on length, not mass: <b>T = 2π√(L/g)</b>. Measure ten swings and divide to reduce error.</div>' },
  { id: 'n4', title: 'Essay outline: technology and society', course: 'EN150', pin: false, t: AGO(6), html: '<h3>Structure</h3><ol><li>Hook: a surprising statistic</li><li>Thesis: technology amplifies existing habits</li><li>Two body paragraphs with evidence</li><li>Counter-argument and rebuttal</li><li>Conclusion</li></ol>' },
  { id: 'n5', title: 'Semester goals', course: '', pin: false, t: AGO(9), html: '<div class="todo"><input type="checkbox">&nbsp;Keep attendance above 90%</div><div class="todo"><input type="checkbox">&nbsp;Finish assignments two days early</div><div class="todo"><input type="checkbox">&nbsp;Read one non-course book</div>' }
];
const SEED_DECK = [
  ['CS201', 'Time complexity of binary search?', 'O(log n)'], ['CS201', 'What is a stack?', 'A LIFO structure: last in, first out'],
  ['CS201', 'Worst case of quicksort?', 'O(n²), when pivots are badly chosen'], ['CS201', 'Difference between BFS and DFS?', 'BFS explores level by level with a queue; DFS goes deep first with a stack or recursion'],
  ['MA210', 'What is an eigenvector?', 'A nonzero vector v where Av = λv'], ['MA210', 'When is a matrix invertible?', 'When its determinant is not zero'],
  ['MA210', 'What is the rank of a matrix?', 'The number of linearly independent rows (or columns)'], ['ST220', 'Define variance', 'The expected squared deviation from the mean'],
  ['ST220', 'What does the Central Limit Theorem say?', 'Sample means approach a normal distribution as n grows'], ['ST220', 'P(A or B) for any events?', 'P(A) + P(B) − P(A and B)'],
  ['PH105', "Newton's second law", 'F = m·a'], ['PH105', 'Unit of power?', 'Watt (joule per second)'],
  ['EN150', 'What makes a strong thesis?', 'It is specific, arguable and previews your reasoning'], ['EC101', 'What is opportunity cost?', 'The value of the next best alternative you give up'],
  ['EC101', 'What shifts a demand curve?', 'Income, tastes, prices of related goods, expectations, number of buyers']
].map(([c, q, a], i) => ({ id: 'c' + i, c, q, a, k: i % 3 === 0 }));
const SEED_ATT = { 'CS201|2026-09-23': 1, 'PH105|2026-10-05': 1, 'ST220|2026-09-18': 1 };
const SEED_GRADES = {
  CS201: [{ id: 'g1', n: 'Quiz 1', s: 85, w: 10 }, { id: 'g2', n: 'Assignment 1', s: 78, w: 15 }],
  MA210: [{ id: 'g3', n: 'Problem set 1', s: 92, w: 10 }, { id: 'g4', n: 'Quiz 1', s: 74, w: 10 }],
  PH105: [{ id: 'g5', n: 'Lab 1', s: 88, w: 10 }, { id: 'g6', n: 'Lab 2', s: 81, w: 10 }],
  EN150: [{ id: 'g7', n: 'Reflection essay', s: 90, w: 20 }],
  ST220: [{ id: 'g8', n: 'Homework 1', s: 70, w: 10 }, { id: 'g9', n: 'Quiz 1', s: 82, w: 10 }],
  EC101: [{ id: 'g10', n: 'Case study', s: 76, w: 15 }]
};
const SEED_FOCUS = [[0, 'CS201', 50], [0, 'MA210', 25], [1, 'ST220', 75], [1, 'CS201', 50], [2, 'PH105', 50], [3, 'MA210', 100], [3, 'EN150', 25], [4, 'CS201', 75], [5, 'ST220', 50], [6, 'EC101', 25]].map(([n, c, m]) => ({ d: rel(n), c, m }));
const SEED_HABITS = [{ id: 'h1', name: 'Read for 30 minutes' }, { id: 'h2', name: 'Review the day’s notes' }, { id: 'h3', name: 'Exercise' }, { id: 'h4', name: 'Sleep before midnight' }];
const SEED_HLOG = Object.fromEntries(SEED_HABITS.map((h, i) => [h.id, [...Array(14).keys()].filter(n => (n + i * 2) % 5 !== 4).map(rel)]));
const SEED = { tasks: SEED_TASKS, events: SEED_EVENTS, notes2: SEED_NOTES, deck: SEED_DECK, att: SEED_ATT, grades: SEED_GRADES, plan: {}, focuslog: SEED_FOCUS, habits: SEED_HABITS, hlog: SEED_HLOG };
const dget = k => store.get(k, SEED[k]);
const EMPTY = k => Array.isArray(SEED[k]) ? [] : {};
const gradeOf = id => { const a = dget('grades')[id] || [], w = a.reduce((s, x) => s + +x.w, 0); return w ? a.reduce((s, x) => s + x.s * x.w, 0) / w : null; };
const attOf = id => { const att = dget('att'), held = LECTURES.filter(e => e.c === id && e.d < TODAY); return { held: held.length, missed: held.filter(e => att[id + '|' + e.d]).length }; };
const toICS = () => {
  const f = (d, t) => d.replace(/-/g, '') + 'T' + (t || '00:00').replace(':', '') + '00';
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Study Hub//EN'];
  allEvents().forEach(e => L.push('BEGIN:VEVENT', 'UID:' + (e.id || e.c + e.d + e.a) + '@studyhub', 'DTSTAMP:' + f(TODAY), 'DTSTART:' + f(e.d, e.a), 'DTEND:' + f(e.d, e.b || e.a),
    'SUMMARY:' + (e.c ? e.c + ' ' : '') + e.n, 'LOCATION:' + (e.room || ''), 'END:VEVENT'));
  L.push('END:VCALENDAR'); return L.join('\r\n');
};

if (typeof updBadge === 'function') updBadge();
