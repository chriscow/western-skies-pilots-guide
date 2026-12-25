// Only the published snapshot is read. Company names are plain text.
(() => {
  const snapshot = window.AIRPORT_STANDINGS;
  if (!snapshot?.rows?.length || !Number.isFinite(Date.parse(snapshot.asOf))) return;
  const {rows, asOf} = snapshot;
  const el = id => document.getElementById('board-' + id);
  const number = value => value.toLocaleString('en-US');
  const field = row => row.name + ' (' + row.code + ')';
  const change = row => Math.max(2000 - row.ws, 1 - row.score);
  const close = row => [1, 2].includes(row.rank) && row.rv > 0 &&
    5 * Math.min(row.ws, row.rv) >= 4 * Math.max(row.ws, row.rv);
  const held = rows.filter(r => r.held).sort((a, b) => a.score - b.score);
  const target = rows.filter(r => !r.held && r.rank).sort((a, b) => change(a) - change(b))[0];
  const intro = [];
  if (held.length) {
    const r = held[0];
    intro.push(r.rv ? 'Our narrowest lead is at ' + field(r) + ', ' + number(r.score) + ' ahead of ' + r.rival + '.'
      : 'We hold ' + field(r) + ' without a listed rival.');
  }
  if (target) intro.push('At ' + field(target) + ', another ' + number(change(target)) +
    ' influence would put us first if the standings hold.');
  const port = rows.find(r => r.code === '0S9');
  if (port?.rank && port !== target && port !== held[0]) {
    intro.push('At Port Townsend (0S9) we ' + (port.score === 0 ? 'are tied for first.'
      : (port.score > 0 ? 'lead by ' : 'trail by ') + number(Math.abs(port.score)) + '.'));
  }
  if (intro.length) el('intro').textContent = intro.join(' ');
  const date = new Date(asOf);
  const displayDate = date.toLocaleDateString('en-US', {month:'short', day:'numeric', year:'numeric', timeZone:'UTC'});
  function showDate() {
    const old = Date.now() - date.getTime() > 7 * 3600000;
    el('date').textContent = held.length + ' of ' + rows.length + ' fields held · Snapshot ' + displayDate +
      ' at ' + asOf.slice(11, 16) + ' UTC' + (old ? ' · Check the game for newer scores.' : '');
    // The scheduled check begins every six hours from this UTC anchor. It may
    // fail or find no score changes, so it is not a promise of a new snapshot.
    const interval = 6 * 3600000;
    const anchor = Date.parse('2026-12-25T22:58:51Z');
    const next = new Date(anchor + Math.max(0, Math.floor((Date.now() - anchor) / interval) + 1) * interval);
    const nextUTC = next.toISOString().slice(0, 16).replace('T', ' ');
    el('refresh').textContent = 'Last published snapshot: ' + displayDate + ' at ' + asOf.slice(11, 16) +
      ' UTC. Next expected check: about ' + nextUTC + ' UTC. Checks run about every six hours; scheduling may vary, and publication may take several minutes or remain unchanged.';
  }
  showDate();
  window.setInterval(showDate, 60000);
  window.addEventListener('pageshow', showDate);
  document.addEventListener('visibilitychange', showDate);

  function cell(tr, main, sub) {
    const td = tr.insertCell();
    td.textContent = main;
    if (sub) {
      const extra = document.createElement('small');
      extra.textContent = sub;
      td.append(extra);
    }
    return td;
  }

  const filters = {
    all: () => true, close, held: r => r.held, target: r => !r.held,
    islands: r => ['Whidbey', 'San Juans', 'Other islands'].includes(r.area),
    san: r => r.area === 'San Juans'
  };
  const order = {
    margin: (a, b) => Math.abs(a.score) - Math.abs(b.score) || a.nm - b.nm,
    near: (a, b) => a.nm - b.nm,
    name: (a, b) => a.code.localeCompare(b.code)
  };
  const limit = 6;
  let expanded = false;
  function render() {
    const q = el('query').value.trim().toLowerCase();
    const list = rows.filter(filters[el('filter').value]).filter(r =>
      [r.code, r.name, r.area, r.rival].join(' ').toLowerCase().includes(q)
    ).sort(order[el('sort').value]);
    const visible = expanded ? list : list.slice(0, limit);
    const body = el('rows');
    body.replaceChildren();
    for (const r of visible) {
      const tr = body.insertRow();
      cell(tr, r.code, r.name);
      const label = r.held ? (close(r) ? 'Close lead' : 'Held') :
        (r.rv < 2000 ? 'Unheld' : close(r) ? 'Close race' : 'Behind');
      const sign = r.score === 0 ? '' : r.score < 0 ? '−' : '+';
      const margin = cell(tr, sign + number(Math.abs(r.score)) + (r.rank ? '' : '*'), label);
      margin.className = close(r) ? 'tight' : r.held ? 'ahead' : '';
      cell(tr, r.rank ? number(r.ws) : '—', r.rank ? 'Rank ' + r.rank : 'Unlisted');
      cell(tr, number(r.rv), r.rival);
      cell(tr, number(r.nm) + ' nm');
    }
    el('count').textContent = list.length ? visible.length + ' of ' + list.length + ' airports' : 'No matching airports.';
    el('more').hidden = list.length <= limit;
    el('more').textContent = expanded ? 'Show fewer' : 'Show all ' + list.length;
    el('more').setAttribute('aria-expanded', String(expanded));
  }
  for (const key of ['query', 'filter', 'sort']) {
    el(key).addEventListener('input', () => { expanded = false; render(); });
  }
  el('more').addEventListener('click', () => {
    expanded = !expanded;
    render();
    if (!expanded) document.getElementById('standings').scrollIntoView();
  });
  render();
  document.getElementById('airport-board').hidden = false;
})();
