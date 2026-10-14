(() => {
const STEPS = [[-14, 'Skim all lecture notes and list weak topics'], [-7, 'Work through practice problems'], [-3, 'Do a past paper under time'], [-1, 'Light review and an early night']];
function render() {
  const plan = dget('plan');
  $('#examList').innerHTML = EXAMS.filter(e => e.d >= TODAY).map(e => {
    const c = cget(e.c), days = Math.round((parse(e.d) - parse(TODAY)) / 864e5);
    return `<article class="cc" style="--c:${c.color}"><h3>${e.c}: ${esc(e.n)} <span class="muted">${days === 0 ? 'today' : 'in ' + days + ' days'}</span></h3>
      <p class="muted">${fmt(e.d, { weekday: 'long', day: 'numeric', month: 'long' })} · ${e.t} · ${esc(c.room)}</p>
      <ul class="mini">${STEPS.map(([o, t]) => {
        const d = parse(e.d); d.setDate(d.getDate() + o); const s = iso(d), k = `${e.c}|${e.n}|${o}`;
        return `<li class="${plan[k] ? 'dn' : s < TODAY ? 'late' : ''}"><label><input type="checkbox" data-k="${k}" ${plan[k] ? 'checked' : ''}> ${t}</label><span class="muted">${fmt(s)}</span></li>`;
      }).join('')}</ul></article>`;
  }).join('') || '<p class="empty">No upcoming exams.</p>';
}
$('#examList').onchange = e => { const k = e.target.dataset.k; if (k) { const p = dget('plan'); p[k] = e.target.checked; store.set('plan', p); render(); } };
render(); addEventListener('shown', render);
})();
