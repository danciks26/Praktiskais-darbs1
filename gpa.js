(() => {
const GRADES = { 'A': 4, 'A-': 3.7, 'B+': 3.3, 'B': 3, 'B-': 2.7, 'C+': 2.3, 'C': 2, 'D': 1, 'F': 0 };
let courses = store.get('gpa', COURSES.map(c => ({ name: c.id + ' ' + c.name, cr: c.cr, g: 'A' })));
function renderGpa() {
  $('#gpaRows').innerHTML = courses.map((c, i) => `
    <div class="g" data-i="${i}">
      <input data-k="name" value="${esc(c.name)}" placeholder="Course name" aria-label="Course name">
      <input data-k="cr" type="number" min="0" step="0.5" value="${c.cr}" aria-label="Credits">
      <select data-k="g" aria-label="Grade">${Object.keys(GRADES).map(g => `<option ${g === c.g ? 'selected' : ''}>${g}</option>`).join('')}</select>
      <button class="x" aria-label="Remove course">✕</button></div>`).join('');
  calcGpa();
}
function calcGpa() {
  const cr = courses.reduce((a, c) => a + (+c.cr || 0), 0);
  const pts = courses.reduce((a, c) => a + (+c.cr || 0) * GRADES[c.g], 0);
  $('#gpaVal').textContent = cr ? (pts / cr).toFixed(2) : '0.00';
  $('#credVal').textContent = cr;
  store.set('gpa', courses);
}
$('#gpaRows').oninput = e => { const r = e.target.closest('.g'); courses[r.dataset.i][e.target.dataset.k] = e.target.value; calcGpa(); };
$('#gpaRows').onclick = e => { if (e.target.matches('.x')) { courses.splice(e.target.closest('.g').dataset.i, 1); renderGpa(); } };
$('#addCourse').onclick = () => { courses.push({ name: '', cr: 3, g: 'A' }); renderGpa(); };
$('#clearGpa').onclick = () => { courses = [{ name: '', cr: 3, g: 'A' }]; renderGpa(); };
renderGpa();
})();
