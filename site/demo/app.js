/* ============================================================
   CONDUCTOR — app.js
   Icons + small interactions. Plain script, works over file://.
   ============================================================ */

lucide.createIcons();

/* ------------------------------------------------------------
   Theme: data-theme on <html>, persisted per product in localStorage.
   The inline <head> guard sets the initial value before CSS loads;
   this only toggles + persists. Icons swap via CSS ([data-theme]).
   ------------------------------------------------------------ */
document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
  btn.addEventListener('click', () => {
    const root = document.documentElement;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('conductor-theme', next); } catch (e) {}
  });
});

/* ------------------------------------------------------------
   Segmented controls (design-system §1):
   [data-seg] container, buttons toggle .on, panels [data-panel="key"]
   ------------------------------------------------------------ */
document.querySelectorAll('[data-seg-scope] [data-seg], [data-seg][data-panels]').forEach(seg => {
  seg.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    seg.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    const scope = seg.closest('[data-seg-scope]') || document;
    scope.querySelectorAll('[data-panel]').forEach(p =>
      p.hidden = p.dataset.panel !== b.dataset.seg);
  });
});

/* ------------------------------------------------------------
   Runs explorer: status filter + quick search + row nav
   ------------------------------------------------------------ */
(function () {
  const seg = document.getElementById('runSeg');
  const search = document.getElementById('runSearch');
  const count = document.getElementById('runCount');
  if (!seg && !search) return;

  const rows = Array.from(document.querySelectorAll('.tbl tbody tr[data-status]'));

  function applyFilter(status, query) {
    const q = (query || '').trim().toLowerCase();
    let shown = 0;
    rows.forEach(r => {
      const okStatus = !status || status === 'all' || r.dataset.status === status;
      const okQuery = !q || r.textContent.toLowerCase().includes(q);
      const show = okStatus && okQuery;
      r.hidden = !show;
      if (show) shown++;
    });
    if (count) {
      count.textContent = (!status || status === 'all') && !q
        ? 'Showing 1–25 of 1,247'
        : 'Showing ' + shown + ' of 1,247 runs';
    }
  }

  if (seg) seg.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    seg.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    applyFilter(b.dataset.seg, search && search.value);
  });

  if (search) search.addEventListener('input', () => {
    const active = seg && seg.querySelector('button.on');
    applyFilter(active ? active.dataset.seg : 'all', search.value);
  });
})();

/* Rows that act as links (run → trace) */
document.querySelectorAll('tr[data-href]').forEach(tr => {
  tr.addEventListener('click', e => {
    if (e.target.closest('a, button, input, label, select')) return;
    window.location.href = tr.dataset.href;
  });
});

/* Select-all checkbox in the runs table */
(function () {
  const all = document.getElementById('selAll');
  if (!all) return;
  all.addEventListener('change', () => {
    document.querySelectorAll('.rowcheck').forEach(c => { c.checked = all.checked; });
  });
})();

/* ------------------------------------------------------------
   Trace waterfall: click a span to select it
   ------------------------------------------------------------ */
document.querySelectorAll('.wfall .wrow').forEach(row => {
  row.addEventListener('click', () => {
    document.querySelectorAll('.wfall .wrow').forEach(r =>
      r.classList.toggle('sel', r === row));
  });
});

/* ------------------------------------------------------------
   Settings: section nav active state
   ------------------------------------------------------------ */
document.querySelectorAll('.set-nav a').forEach(a => {
  a.addEventListener('click', () => {
    document.querySelectorAll('.set-nav a').forEach(x =>
      x.classList.toggle('on', x === a));
  });
});

/* Test-connection buttons: brief "Testing…" feedback */
document.querySelectorAll('[data-test]').forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.dataset.busy) return;
    btn.dataset.busy = '1';
    const orig = btn.textContent;
    btn.textContent = 'Testing…';
    setTimeout(() => { btn.textContent = orig; delete btn.dataset.busy; }, 900);
  });
});

/* Revoke API-key buttons: mark row as revoked */
document.querySelectorAll('[data-revoke]').forEach(btn => {
  btn.addEventListener('click', () => {
    const tr = btn.closest('tr');
    btn.textContent = 'Revoked';
    btn.disabled = true;
    if (tr) tr.style.opacity = '0.45';
  });
});
