(() => {
let tasks = dget('tasks'), filter = 'all', fresh = null;
COURSES.forEach(c => $('#taskCrs').add(new Option(c.id, c.id)));
function renderTasks() {
  const today = TODAY, shown = tasks.filter(t => filter === 'all' || (filter === 'done') === t.done);
  $('#taskList').innerHTML = shown.length ? shown.map(t => `
    <li class="p-${t.pri} ${t.done ? 'done' : ''} ${t.due && t.due < today && !t.done ? 'late' : ''} ${t.id === fresh ? 'fresh' : ''}" data-id="${t.id}" ${t.course ? `style="--c:${cget(t.course).color}"` : ''}>
      <input type="checkbox" ${t.done ? 'checked' : ''} aria-label="Mark done">
      <div class="grow"><div class="t">${esc(t.text)}</div><div class="muted due">${t.course ? t.course + ' · ' : ''}${t.due ? 'Due ' + t.due : 'No due date'} · ${t.pri} priority</div></div>
      <button class="x" aria-label="Delete task">✕</button></li>`).join('')
    : '<li class="empty">Nothing here yet. Add a task above.</li>';
  fresh = null; updBadge(); store.set('tasks', tasks);
}
$('#taskForm').onsubmit = e => {
  e.preventDefault();
  tasks.unshift({ id: uid(), text: $('#taskText').value.trim(), due: $('#taskDue').value, pri: $('#taskCourse').value, course: $('#taskCrs').value, done: false });
  e.target.reset(); renderTasks();
};
$('#taskList').onclick = e => {
  const li = e.target.closest('li[data-id]'); if (!li) return;
  if (e.target.matches('.x')) tasks = tasks.filter(t => t.id !== li.dataset.id);
  else if (e.target.matches('input')) { const t = tasks.find(t => t.id === li.dataset.id); t.done = !t.done; if (t.done) fresh = t.id; }
  renderTasks();
};
$('#taskFilters').onclick = e => {
  if (!e.target.dataset.f) return; filter = e.target.dataset.f;
  $$('#taskFilters button').forEach(b => b.classList.toggle('on', b === e.target)); renderTasks();
};
renderTasks(); addEventListener('shown', () => { tasks = dget('tasks'); renderTasks(); });
})();
