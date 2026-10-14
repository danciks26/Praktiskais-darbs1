(() => {
const KEYS = [...Object.keys(SEED), 'gpa', 'sess'];
const say = t => { $('#msg').textContent = t; };
$('#expBtn').onclick = () => { download('study-hub-data.json', JSON.stringify(Object.fromEntries(KEYS.map(k => [k, store.get(k, SEED[k] ?? null)])), null, 2), 'application/json'); say('Data exported.'); };
$('#impFile').onchange = async e => {
  try {
    const o = JSON.parse(await e.target.files[0].text()); let n = 0;
    KEYS.forEach(k => { if (k in o) { store.set(k, o[k]); n++; } });
    say(n + ' sections imported. Reloading…'); setTimeout(() => location.reload(), 600);
  } catch { say('That file is not valid Study Hub data.'); }
};
$('#clearBtn').onclick = () => {
  Object.keys(SEED).forEach(k => store.set(k, EMPTY(k))); store.set('gpa', [{ name: '', cr: 3, g: 'A' }]);
  say('Sample data cleared. You are starting fresh.'); setTimeout(() => location.reload(), 600);
};
$('#restoreBtn').onclick = () => { KEYS.forEach(k => { try { localStorage.removeItem('sh_' + k); } catch {} }); say('Sample data restored.'); setTimeout(() => location.reload(), 600); };
})();
