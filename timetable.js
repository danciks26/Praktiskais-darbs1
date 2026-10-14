(() => {
const H0 = 8, H1 = 18, PX = 56;
function render() {
  const now = new Date(), dow = now.getDay(), mins = h => +h.slice(0, 2) * 60 + +h.slice(3);
  let h = '<div></div>' + [1, 2, 3, 4, 5].map(d => `<div class="th${d === dow ? ' now' : ''}">${DAYS[d]}</div>`).join('');
  h += `<div class="tcol" style="height:${(H1 - H0) * PX}px">${Array.from({ length: H1 - H0 }, (_, i) => `<span class="muted hr" style="top:${i * PX}px">${pad(H0 + i)}:00</span>`).join('')}</div>`;
  for (let d = 1; d <= 5; d++) {
    const blocks = COURSES.flatMap(c => c.slots.filter(s => s[0] === d).map(s => ({ c, s })));
    const nowLine = d === dow && now.getHours() >= H0 && now.getHours() < H1 ? `<i class="nowline" style="top:${(now.getHours() * 60 + now.getMinutes() - H0 * 60) / 60 * PX}px"></i>` : '';
    h += `<div class="tcol day${d === dow ? ' today' : ''}" style="height:${(H1 - H0) * PX}px">${blocks.map(({ c, s }) =>
      `<div class="blk" style="background:${c.color};top:${(mins(s[1]) - H0 * 60) / 60 * PX}px;height:${(mins(s[2]) - mins(s[1])) / 60 * PX - 2}px"><b>${c.id}</b><br>${s[1]}–${s[2]}<br>${esc(c.room)}</div>`).join('')}${nowLine}</div>`;
  }
  $('#ttGrid').innerHTML = h;
}
$('#printBtn').onclick = () => print();
render(); addEventListener('shown', render);
})();
