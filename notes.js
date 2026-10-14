(() => {
let notes = dget('notes2'), cur = null;
const text = h => new DOMParser().parseFromString((h || '').replace(/<\/(div|li|h3|p|ul|ol)>/gi, ' </$1>'), 'text/html').body.textContent.replace(/\s+/g, ' ').trim();
function clean(h) {
  const d = new DOMParser().parseFromString(h || '', 'text/html');
  d.querySelectorAll('script,iframe,object,embed,link,style,meta').forEach(n => n.remove());
  d.body.querySelectorAll('*').forEach(n => [...n.attributes].forEach(a => { if (/^on/i.test(a.name) || /javascript:/i.test(a.value)) n.removeAttribute(a.name); }));
  return d.body.innerHTML;
}
COURSES.forEach(c => { $('#noteCourse').add(new Option(c.id, c.id)); $('#noteFilter').add(new Option(c.id, c.id)); });
function list() {
  const q = $('#noteSearch').value.toLowerCase(), f = $('#noteFilter').value;
  const rows = notes.filter(n => (!f || n.course === f) && (n.title + ' ' + text(n.html)).toLowerCase().includes(q)).sort((a, b) => (b.pin ? 1 : 0) - (a.pin ? 1 : 0) || b.t - a.t);
  $('#noteList').innerHTML = rows.map(n => `<li class="n${n.id === cur ? ' sel' : ''}" data-id="${n.id}" style="border-left:4px solid ${cget(n.course).color}"><strong>${esc(n.title || 'Untitled')}</strong><span class="muted">${n.pin ? 'Pinned · ' : ''}${n.course ? n.course + ' · ' : ''}${esc(text(n.html).slice(0, 48))}</span></li>`).join('') || '<li class="empty">No notes found.</li>';
}
function wc() { const w = $('#noteBody').innerText.trim().split(/\s+/).filter(Boolean).length; $('#wordCount').textContent = w + (w === 1 ? ' word' : ' words'); }
function open(id) {
  cur = id; const n = notes.find(x => x.id === id), off = !n;
  $('#noteTitle').value = n?.title || ''; $('#noteCourse').value = n?.course || ''; $('#noteBody').innerHTML = n ? clean(n.html) : '';
  $('#noteBody').contentEditable = !off; $('#noteTitle').disabled = off; $('#pinNote').textContent = n?.pin ? 'Pinned' : 'Pin'; $('#pinNote').setAttribute('aria-pressed', !!n?.pin);
  list(); wc();
}
function save() {
  const n = notes.find(x => x.id === cur); if (!n) return;
  n.title = $('#noteTitle').value; n.course = $('#noteCourse').value; n.html = $('#noteBody').innerHTML; n.t = Date.now();
  store.set('notes2', notes); list(); wc();
}
$('#noteTitle').oninput = $('#noteBody').oninput = save;
$('#noteCourse').onchange = save; $('#noteSearch').oninput = list; $('#noteFilter').onchange = list;
$('#newNote').onclick = () => { const n = { id: uid(), title: '', course: $('#noteFilter').value, pin: false, t: Date.now(), html: '' }; notes.unshift(n); store.set('notes2', notes); open(n.id); $('#noteTitle').focus(); };
$('#noteList').onclick = e => { const li = e.target.closest('li[data-id]'); if (li) open(li.dataset.id); };
$('#pinNote').onclick = () => { const n = notes.find(x => x.id === cur); if (n) { n.pin = !n.pin; store.set('notes2', notes); open(cur); } };
$('#delNote').onclick = () => { notes = notes.filter(n => n.id !== cur); store.set('notes2', notes); open(notes[0]?.id || null); };
$('#tools').onmousedown = e => e.preventDefault();
$('#tools').onclick = e => {
  const c = e.target.dataset.cmd; if (!c || !cur) return; $('#noteBody').focus();
  if (c === 'h') document.execCommand('formatBlock', false, document.queryCommandValue('formatBlock') === 'h3' ? 'div' : 'h3');
  else if (c === 'mark') document.execCommand('insertHTML', false, '<mark>' + esc(getSelection().toString() || 'highlight') + '</mark>');
  else if (c === 'todo') document.execCommand('insertHTML', false, '<div class="todo"><input type="checkbox">&nbsp;</div>');
  else document.execCommand(c);
  save();
};
$('#noteBody').addEventListener('click', e => { if (e.target.type === 'checkbox') { e.target.toggleAttribute('checked', e.target.checked); save(); } });
function sync() { notes = dget('notes2'); const o = store.get('openNote', null); if (o) store.set('openNote', null); open(notes.some(n => n.id === (o || cur)) ? (o || cur) : notes[0]?.id || null); }
sync(); addEventListener('shown', sync);
})();
