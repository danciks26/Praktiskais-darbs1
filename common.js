'use strict';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('sh_' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('sh_' + k, JSON.stringify(v)); } catch {} }
};
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const TOOLS = [["overview", "dashboard", "Dashboard"], ["overview", "timetable", "Timetable"], ["overview", "calendar", "Calendar"], ["overview", "exams", "Exams"], ["courses", "courses", "Courses"], ["courses", "attendance", "Attendance"], ["courses", "grades", "Grades"], ["courses", "gpa", "GPA calculator"], ["work", "tasks", "Tasks"], ["work", "focus", "Focus timer"], ["work", "habits", "Habits"], ["study", "notes", "Notes"], ["study", "cards", "Flashcards"], ["app", "settings", "Settings"]];
const GROUPS = [["overview", "Overview"], ["courses", "Courses"], ["work", "Work"], ["study", "Study"], ["app", "App"]];
const openPage = id => {
  const t = TOOLS.find(x => x[1] === id) || TOOLS.find(x => x[0] === id) || TOOLS[0];
  if (window.__B) location.hash === '#' + t[1] ? dispatchEvent(new Event('shown')) : location.hash = t[1];
  else if (document.body.dataset.page === t[0]) location.hash = t[1];
  else location.href = t[0] + '.html#' + t[1];
};
function showTab(g, id) {
  $$('[data-tab]', g).forEach(s => s.hidden = s.dataset.tab !== id);
  $$('.tabs button', g).forEach(b => { const on = b.dataset.t === id; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
  dispatchEvent(new Event('shown'));
}
const updBadge = () => { const el = $('#taskCount'); if (el && typeof dget === 'function') el.textContent = dget('tasks').filter(t => !t.done).length; };
const download = (name, text, type = 'text/plain') => {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
const ACC = { indigo: ['#3a4fd8', '#7b8cff', '#fff', '#10152a'], teal: ['#0b8a7c', '#3cc9b6', '#fff', '#0c2622'], amber: ['#b45f0a', '#f0a04b', '#fff', '#2a1805'], rose: ['#c2255c', '#ff7aa8', '#fff', '#2d0f1b'] };

(function buildSide() {
  const B = !!window.__B, cur = document.body.dataset.page;
  const link = ([id, n]) => `<a href="${B ? '#' + id : id + '.html'}" class="${id === cur ? 'active' : ''}">${n}${id === 'work' ? '<span class="badge" id="taskCount">0</span>' : ''}</a>`;
  $('#side').innerHTML = `<a class="brand" href="${B ? '#overview' : 'overview.html'}">Study Hub</a>
    <nav class="nav" aria-label="Pages">${GROUPS.map(link).join('')}</nav>
    <div class="sws" id="sws">${Object.entries(ACC).map(([k, v]) => `<button class="sw" data-k="${k}" style="--sw:${v[0]}" aria-label="${k} accent"></button>`).join('')}</div>
    <p class="muted hint">Press / to search</p><button class="ghost" id="themeBtn"></button>`;
  const applyAccent = () => {
    const dark = document.documentElement.dataset.theme === 'dark', k = store.get('accent', 'indigo'), a = ACC[k] || ACC.indigo, s = document.documentElement.style;
    s.setProperty('--accent', dark ? a[1] : a[0]); s.setProperty('--accent-ink', dark ? a[3] : a[2]);
    $$('.sw').forEach(b => b.classList.toggle('on', b.dataset.k === k));
  };
  const setTheme = t => {
    document.documentElement.dataset.theme = t; store.set('theme', t);
    $('#themeBtn').textContent = t === 'dark' ? 'Switch to light' : 'Switch to dark'; applyAccent();
  };
  setTheme(store.get('theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  $('#themeBtn').onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  $('#sws').onclick = e => { if (e.target.dataset.k) { store.set('accent', e.target.dataset.k); applyAccent(); } };
})();

/* Command palette: press / or Ctrl+K */
(function palette() {
  const o = document.createElement('div'); o.className = 'pal'; o.hidden = true;
  o.innerHTML = '<div role="dialog" aria-label="Search"><input id="palQ" placeholder="Jump to a page or search notes" aria-label="Search"><ul id="palL"></ul></div>';
  document.body.appendChild(o);
  let items = [], sel = 0;
  const text = h => new DOMParser().parseFromString((h || '').replace(/<\/(div|li|h3|p|ul|ol)>/gi, ' </$1>'), 'text/html').body.textContent;
  function build() {
    const q = $('#palQ').value.toLowerCase().trim();
    items = TOOLS.filter(p => p[2].toLowerCase().includes(q)).map(([, id, n]) => ({ t: 'Go to ' + n, f: () => openPage(id) }));
    if (q && 'toggle dark mode theme'.includes(q)) items.push({ t: 'Toggle dark mode', f: () => $('#themeBtn').click() });
    if (q.length > 1 && typeof dget === 'function')
      items.push(...dget('notes2').filter(n => (n.title + ' ' + text(n.html)).toLowerCase().includes(q)).slice(0, 5).map(n => ({ t: 'Note: ' + (n.title || 'Untitled'), f: () => { store.set('openNote', n.id); openPage('notes'); } })));
    sel = Math.min(sel, Math.max(0, items.length - 1));
    $('#palL').innerHTML = items.map((i, k) => `<li class="${k === sel ? 'on' : ''}" data-k="${k}">${esc(i.t)}</li>`).join('') || '<li>No matches</li>';
  }
  const open = () => { o.hidden = false; $('#palQ').value = ''; sel = 0; build(); $('#palQ').focus(); };
  const close = () => { o.hidden = true; };
  const run = k => { const i = items[k]; close(); if (i) i.f(); };
  document.addEventListener('keydown', e => {
    const typing = /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.target.isContentEditable;
    if ((e.key === '/' && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) { e.preventDefault(); open(); }
    else if (e.key === 'Escape') close();
  });
  $('#palQ').oninput = () => { sel = 0; build(); };
  $('#palQ').onkeydown = e => {
    if (e.key === 'ArrowDown') { sel = Math.min(sel + 1, items.length - 1); build(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { sel = Math.max(sel - 1, 0); build(); e.preventDefault(); }
    else if (e.key === 'Enter') run(sel);
  };
  $('#palL').onclick = e => { if (e.target.dataset.k) run(+e.target.dataset.k); };
  o.onclick = e => { if (e.target === o) close(); };
})();

/* Tabs inside each group page */
(function tabs() {
  const gs = $$('.group');
  gs.forEach(g => {
    const ts = TOOLS.filter(t => t[0] === g.dataset.group), bar = $('.tabs', g);
    if (bar && ts.length > 1) {
      bar.innerHTML = ts.map(([, id, n]) => `<button role="tab" data-t="${id}">${n}</button>`).join('');
      bar.onclick = e => { const id = e.target.dataset.t; if (!id) return; if (window.__B) location.hash = id; else { history.replaceState(null, '', '#' + id); showTab(g, id); } };
    } else if (bar) bar.hidden = true;
  });
  if (!window.__B && gs[0]) {
    const pick = () => { const g = gs[0], h = location.hash.slice(1), t = TOOLS.find(x => x[1] === h && x[0] === g.dataset.group) || TOOLS.find(x => x[0] === g.dataset.group); showTab(g, t[1]); };
    pick(); addEventListener('hashchange', pick);
  }
})();

if (!window.__B && 'serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
