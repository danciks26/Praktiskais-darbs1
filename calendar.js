(() => {
let view = parse(TODAY); view.setDate(1);
let sel = TODAY;
function render() {
  const y = view.getFullYear(), m = view.getMonth(), ev = allEvents();
  $('#calTitle').textContent = view.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
  const off = (new Date(y, m, 1).getDay() + 6) % 7, n = new Date(y, m + 1, 0).getDate(), cells = [];
  for (let i = 0; i < Math.ceil((off + n) / 7) * 7; i++) {
    const d = new Date(y, m, 1 - off + i), s = iso(d), es = ev.filter(e => e.d === s);
    cells.push(`<button class="day${d.getMonth() !== m ? ' out' : ''}${s === TODAY ? ' today' : ''}${s === sel ? ' sel' : ''}" data-d="${s}"><b>${d.getDate()}</b>
      ${es.slice(0, 2).map(e => `<span class="chip" style="background:${cget(e.c).color}">${esc(e.c || 'Event')}${e.k === 'exam' ? ' ★' : ''}</span>`).join('')}${es.length > 2 ? `<span class="muted">+${es.length - 2}</span>` : ''}</button>`);
  }
  $('#calGrid').innerHTML = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => `<div class="h">${d}</div>`).join('') + cells.join('');
  const es = ev.filter(e => e.d === sel);
  $('#selTitle').textContent = fmt(sel, { weekday: 'long', day: 'numeric', month: 'long' });
  $('#selList').innerHTML = es.map(e => evLi(e)).join('') || '<li class="empty">Nothing scheduled. Add an event below.</li>';
  $('#legend').innerHTML = COURSES.map(c => `<span class="chip" style="background:${c.color}">${c.id}</span>`).join('') + '<span class="muted">★ marks an exam or deadline</span>';
}
$('#calGrid').onclick = e => { const b = e.target.closest('.day'); if (b) { sel = b.dataset.d; render(); } };
const shift = d => { view = new Date(view.getFullYear(), view.getMonth() + d, 1); render(); };
$('#calPrev').onclick = () => shift(-1); $('#calNext').onclick = () => shift(1);
$('#calToday').onclick = () => { sel = TODAY; view = parse(TODAY); view.setDate(1); render(); };
$('#icsBtn').onclick = () => download('study-hub.ics', toICS(), 'text/calendar');
$('#evForm').onsubmit = e => {
  e.preventDefault();
  store.set('events', [...dget('events'), { id: uid(), d: sel, c: '', k: 'custom', n: $('#evName').value.trim(), a: $('#evTime').value, b: '', room: '' }]);
  e.target.reset(); render();
};
$('#selList').onclick = e => { const id = e.target.dataset.del; if (id) { store.set('events', dget('events').filter(x => x.id !== id)); render(); } };
render(); addEventListener('shown', render);
})();
