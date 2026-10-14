(() => {
let total = 1500, left = total, tick = null, mode = 25;
const crs = $('#focusCourse'); COURSES.forEach(c => crs.add(new Option(c.id + ' ' + c.name, c.id)));
const sess = store.get('sess', { d: '', n: 0 });
if (sess.d !== new Date().toDateString()) { sess.d = new Date().toDateString(); sess.n = 0; }
function logMin(m) { const l = dget('focuslog'); l.push({ d: TODAY, c: crs.value, m }); store.set('focuslog', l); sess.n++; store.set('sess', sess); chart(); drawClock(); }
function chart() {
  const l = dget('focuslog'), days = [...Array(7).keys()].map(i => rel(6 - i)), tot = days.map(d => l.filter(x => x.d === d).reduce((s, x) => s + x.m, 0)), mx = Math.max(60, ...tot);
  $('#weekChart').innerHTML = days.map((d, i) => `<div class="col"><span class="muted">${tot[i] || ''}</span><div class="barv" style="height:${Math.round(tot[i] / mx * 110)}px"></div><span class="muted">${parse(d).toLocaleDateString('en-GB', { weekday: 'short' })}</span></div>`).join('');
  const sum = tot.reduce((a, b) => a + b, 0); $('#weekTotal').textContent = Math.floor(sum / 60) + ' h ' + (sum % 60) + ' min';
  const by = COURSES.map(c => ({ c, m: l.filter(x => x.c === c.id && x.d >= days[0]).reduce((s, x) => s + x.m, 0) })).filter(x => x.m), top = Math.max(1, ...by.map(x => x.m));
  $('#byCourse').innerHTML = by.map(({ c, m }) => `<li><span class="chip" style="background:${c.color}">${c.id}</span><div class="grow"><div class="bar" style="margin:0;max-width:none"><span style="width:${m / top * 100}%;background:${c.color}"></span></div></div><span class="muted">${m} min</span></li>`).join('') || '<li class="empty">No sessions logged this week.</li>';
}
function drawClock() {
  const m = pad(Math.floor(left / 60)), s = pad(left % 60);
  $('#clock').textContent = `${m}:${s}`; $('#bar').style.width = ((total - left) / total * 100) + '%'; $('#sessions').textContent = sess.n;
  document.title = tick ? `${m}:${s} · Study Hub` : 'Study Hub';
}
function stop() { clearInterval(tick); tick = null; $('#startBtn').textContent = 'Start'; }
$('#startBtn').onclick = () => {
  if (tick) return stop();
  $('#startBtn').textContent = 'Pause';
  tick = setInterval(() => { left--; if (left <= 0) { left = 0; stop(); if (mode === 25) logMin(25); document.title = 'Time is up · Study Hub'; } drawClock(); }, 1000);
  drawClock();
};
$('#resetBtn').onclick = () => { stop(); left = total; drawClock(); };
$('#manual').onclick = () => logMin(25);
$('#modes').onclick = e => {
  if (!e.target.dataset.m) return; stop(); mode = +e.target.dataset.m; total = left = mode * 60;
  $$('#modes button').forEach(b => b.classList.toggle('on', b === e.target)); drawClock();
};
drawClock(); chart(); addEventListener('shown', chart);
})();
