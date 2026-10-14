(() => {
function render() {
  const hs = dget('habits'), log = dget('hlog'), days = [...Array(7).keys()].map(i => rel(6 - i));
  $('#habitList').innerHTML = hs.map(h => {
    const set = new Set(log[h.id] || []); let s = 0;
    for (let i = set.has(TODAY) ? 0 : 1; set.has(rel(i)); i++) s++;
    return `<li data-id="${h.id}"><div class="grow"><div class="t">${esc(h.name)}</div><div class="muted">${s} day streak</div></div>
      <div class="dots">${days.map(d => `<button class="dot${set.has(d) ? ' on' : ''}" data-d="${d}" aria-pressed="${set.has(d)}" aria-label="${fmt(d)}">${parse(d).toLocaleDateString('en-GB', { weekday: 'narrow' })}</button>`).join('')}</div>
      <button class="x" data-del="1" aria-label="Delete habit">✕</button></li>`;
  }).join('') || '<li class="empty">No habits yet. Add one below.</li>';
}
$('#habitList').onclick = e => {
  const li = e.target.closest('li[data-id]'); if (!li) return; const id = li.dataset.id, log = dget('hlog');
  if (e.target.dataset.del) { store.set('habits', dget('habits').filter(h => h.id !== id)); delete log[id]; }
  else if (e.target.dataset.d) { const s = new Set(log[id] || []), d = e.target.dataset.d; s.has(d) ? s.delete(d) : s.add(d); log[id] = [...s]; }
  else return;
  store.set('hlog', log); render();
};
$('#habitForm').onsubmit = e => { e.preventDefault(); store.set('habits', [...dget('habits'), { id: uid(), name: $('#habitName').value.trim() }]); e.target.reset(); render(); };
render(); addEventListener('shown', render);
})();
