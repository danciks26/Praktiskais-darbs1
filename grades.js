(() => {
COURSES.forEach(c => $('#gCourse').add(new Option(c.id, c.id)));
function render() {
  const g = dget('grades'), target = +$('#target').value || 80;
  $('#gradeGrid').innerHTML = COURSES.map(c => {
    const a = g[c.id] || [], w = a.reduce((s, x) => s + +x.w, 0), sum = a.reduce((s, x) => s + x.s * x.w, 0), rem = 100 - w, need = rem > 0 ? (target * 100 - sum) / rem : null;
    return `<article class="cc" style="--c:${c.color}"><h3>${c.id} <span class="muted">${w ? (sum / w).toFixed(1) + '% so far' : 'No grades'}</span></h3><p class="cname">${esc(c.name)}</p>
      <ul class="mini">${a.map(x => `<li><span>${esc(x.n)}</span><span class="muted">${x.s}% · ${x.w}% weight</span><button class="x" data-c="${c.id}" data-id="${x.id}" aria-label="Delete grade">✕</button></li>`).join('') || '<li class="muted">Add your first grade above.</li>'}</ul>
      <p class="muted">${rem > 0 ? (need > 100 ? `To reach ${target}% you would need ${need.toFixed(0)}% on the remaining ${rem}%, which is out of reach.` : `To reach ${target}% you need ${Math.max(0, need).toFixed(0)}% on the remaining ${rem}%.`) : 'All weight graded.'}</p></article>`;
  }).join('');
}
$('#gForm').onsubmit = e => {
  e.preventDefault(); const g = dget('grades'), c = $('#gCourse').value;
  (g[c] = g[c] || []).push({ id: uid(), n: $('#gName').value.trim(), s: +$('#gScore').value, w: +$('#gW').value });
  store.set('grades', g); e.target.reset(); render();
};
$('#gradeGrid').onclick = e => { if (e.target.dataset.id) { const g = dget('grades'); g[e.target.dataset.c] = g[e.target.dataset.c].filter(x => x.id !== e.target.dataset.id); store.set('grades', g); render(); } };
$('#target').oninput = render;
render(); addEventListener('shown', render);
})();
