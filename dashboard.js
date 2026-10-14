(() => {
const dur = ms => { const m = Math.max(1, Math.round(ms / 6e4)); return m < 60 ? m + ' min' : m < 1440 ? Math.floor(m / 60) + ' h ' + (m % 60) + ' min' : Math.round(m / 1440) + ' days'; };
function hero() {
  const now = new Date(), at = (e, t) => { const [h, m] = (t || '00:00').split(':'); const d = parse(e.d); d.setHours(+h, +m); return d; };
  let cur = null, nxt = null;
  for (const e of allEvents()) {
    if (!e.a) continue;
    const s = at(e, e.a), f = e.b ? at(e, e.b) : new Date(+s + 36e5);
    if (s <= now && now < f) { cur = { e, ms: f - now }; break; }
    if (s > now) { nxt = { e, ms: s - now }; break; }
  }
  const h = cur || nxt, el = $('#hero');
  if (!h) { el.style.setProperty('--hc', 'var(--accent)'); el.innerHTML = '<div><div class="big">Semester complete</div></div>'; return; }
  const e = h.e, c = cget(e.c);
  el.style.setProperty('--hc', c.color);
  el.innerHTML = `<div><div class="lbl">${cur ? 'Happening now' : 'Up next'}</div><div class="big">${esc(e.c || e.n)}</div>
    <div>${esc(e.c ? c.name + ' · ' + e.n : '')}</div><div>${fmt(e.d)} · ${e.a}${e.b ? '–' + e.b : ''}${e.room ? ' · ' + esc(e.room) : ''}</div></div>
    <div class="cd"><div class="lbl">${cur ? 'Ends in' : 'Starts in'}</div><div class="big">${dur(h.ms)}</div></div>`;
}
function render() {
  const hr = new Date().getHours();
  $('#greet').textContent = (hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening') + '. ' + fmt(TODAY, { weekday: 'long', day: 'numeric', month: 'long' }) + ' · ' + SEM.name;
  hero();
  const ev = allEvents(), end = iso(new Date(Date.now() + 7 * 864e5));
  const td = ev.filter(e => e.d === TODAY), up = ev.filter(e => e.d > TODAY && e.d <= end).slice(0, 8);
  const tasks = dget('tasks').filter(t => !t.done), exam = ev.find(e => e.k === 'exam' && e.d >= TODAY);
  const span = (parse(SEM.end) - parse(SEM.start)) / 864e5, gone = Math.min(span, Math.max(0, (parse(TODAY) - parse(SEM.start)) / 864e5));
  const wk = dget('focuslog').filter(x => x.d >= rel(6)).reduce((s, x) => s + x.m, 0);
  const tiles = [
    [td.filter(e => e.k === 'lecture').length, 'Lectures today'], [tasks.length, 'Open tasks'],
    [exam ? Math.round((parse(exam.d) - parse(TODAY)) / 864e5) + ' days' : 'None', exam ? 'Until ' + exam.c + ' ' + exam.n.toLowerCase() : 'No exams ahead'],
    [Math.floor(wk / 60) + ' h ' + (wk % 60) + ' m', 'Focused this week'], [Math.round(gone / span * 100) + '%', 'Of the semester done']
  ];
  $('#tiles').innerHTML = tiles.map(([v, l]) => `<div class="tile"><strong>${v}</strong><span class="muted">${l}</span></div>`).join('');
  $('#dToday').innerHTML = td.map(e => evLi(e)).join('') || '<li class="empty">Nothing scheduled today. A good day to clear your tasks.</li>';
  $('#dUp').innerHTML = up.map(e => evLi(e, true)).join('') || '<li class="empty">Nothing in the next 7 days.</li>';
  $('#dTasks').innerHTML = tasks.sort((a, b) => (a.due || '9').localeCompare(b.due || '9')).slice(0, 5).map(t =>
    `<li class="p-${t.pri}${t.due && t.due < TODAY ? ' late' : ''}"><div class="grow"><div class="t">${esc(t.text)}</div><div class="muted due">${t.course ? t.course + ' · ' : ''}${t.due ? 'Due ' + fmt(t.due) : 'No due date'}</div></div></li>`).join('') || '<li class="empty">All caught up.</li>';
}
render(); addEventListener('shown', render); setInterval(hero, 30000);
})();
