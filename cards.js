(() => {
let deck = dget('deck'), idx = 0, flipped = false;
COURSES.forEach(c => { $('#cardCourse').add(new Option(c.id, c.id)); $('#cardFilter').add(new Option(c.id, c.id)); });
const vw = () => deck.filter(c => !$('#cardFilter').value || c.c === $('#cardFilter').value);
function render() {
  const v = vw(); idx = Math.min(idx, Math.max(0, v.length - 1)); const c = v[idx];
  $('#card').classList.toggle('on', flipped && !!c);
  $('#cf').textContent = c ? c.q : 'Add your first card above.'; $('#cb').textContent = c ? c.a : '';
  $('#cf').style.background = c?.c ? cget(c.c).color : ''; $('#cardPos').textContent = v.length ? `${idx + 1} / ${v.length}${c.c ? ' · ' + c.c : ''}` : '0 / 0';
  $('#known').textContent = `${v.filter(x => x.k).length} of ${v.length} known`; store.set('deck', deck);
}
const flip = () => { if (vw().length) { flipped = !flipped; render(); } };
const move = d => { const n = vw().length; if (!n) return; flipped = false; idx = (idx + d + n) % n; render(); };
$('#card').onclick = flip;
$('#card').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } };
$('#cardForm').onsubmit = e => { e.preventDefault(); deck.push({ id: uid(), c: $('#cardCourse').value, q: $('#cardQ').value.trim(), a: $('#cardA').value.trim(), k: false }); $('#cardFilter').value = ''; idx = deck.length - 1; flipped = false; e.target.reset(); render(); };
$('#prevCard').onclick = () => move(-1); $('#nextCard').onclick = () => move(1);
$('#gotIt').onclick = () => { const c = vw()[idx]; if (c) { c.k = true; move(1); } };
$('#again').onclick = () => { const c = vw()[idx]; if (c) { c.k = false; move(1); } };
$('#cardFilter').onchange = () => { idx = 0; flipped = false; render(); };
$('#shuffleCard').onclick = () => { deck.sort(() => Math.random() - .5); idx = 0; flipped = false; render(); };
$('#delCard').onclick = () => { const c = vw()[idx]; if (c) { deck.splice(deck.indexOf(c), 1); flipped = false; render(); } };
render(); addEventListener('shown', () => { deck = dget('deck'); render(); });
})();
