(() => {
function render() {
  $('#courseGrid').innerHTML = COURSES.map(c => {
    const ls = LECTURES.filter(e => e.c === c.id), a = attOf(c.id), g = gradeOf(c.id);
    const next = ls.find(e => e.d >= TODAY), ex = EXAMS.find(e => e.c === c.id && e.d >= TODAY);
    const pct = a.held ? Math.round((a.held - a.missed) / a.held * 100) : 100;
    return `<article class="cc" style="--c:${c.color}"><h3>${c.id} <span class="muted">${c.cr} credits</span></h3>
      <p class="cname">${esc(c.name)}</p><p class="muted">${esc(c.lec)} · Room ${esc(c.room)}</p>
      <p class="muted">${c.slots.map(s => DAYS[s[0]] + ' ' + s[1]).join(', ')}</p>
      <div class="bar"><span style="width:${a.held / ls.length * 100}%"></span></div>
      <p class="muted">${a.held} of ${ls.length} lectures held${next ? '. Next: ' + fmt(next.d) : ''}</p>
      <p class="muted">Attendance ${pct}% · Grade ${g === null ? 'not graded' : g.toFixed(1) + '%'}</p>
      ${ex ? `<p class="muted"><strong>${esc(ex.n)}:</strong> ${fmt(ex.d)}</p>` : ''}</article>`;
  }).join('');
}
render(); addEventListener('shown', render);
})();
