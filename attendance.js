(() => {
function render() {
  const att = dget('att');
  $('#attGrid').innerHTML = COURSES.map(c => {
    const a = attOf(c.id), pct = a.held ? Math.round((a.held - a.missed) / a.held * 100) : 100;
    const chips = LECTURES.filter(e => e.c === c.id && e.d < TODAY).map(e => `<button class="ac${att[c.id + '|' + e.d] ? ' miss' : ''}" data-k="${c.id}|${e.d}" aria-pressed="${!!att[c.id + '|' + e.d]}" title="${att[c.id + '|' + e.d] ? 'Missed' : 'Attended'}">${fmt(e.d, { day: 'numeric', month: 'short' })}</button>`).join('');
    return `<article class="cc" style="--c:${c.color}"><h3>${c.id} <span class="muted${pct < 80 ? ' bad' : ''}">${pct}% attended${pct < 80 ? ' (below 80%)' : ''}</span></h3>
      <p class="cname">${esc(c.name)}</p><div class="bar"><span style="width:${pct}%"></span></div>
      <p class="muted">${a.held - a.missed} attended, ${a.missed} missed. Tap a date to mark it missed.</p><div class="chips">${chips || '<span class="muted">No lectures held yet.</span>'}</div></article>`;
  }).join('');
}
$('#attGrid').onclick = e => { const k = e.target.dataset.k; if (k) { const a = dget('att'); a[k] ? delete a[k] : a[k] = 1; store.set('att', a); render(); } };
render(); addEventListener('shown', render);
})();
