/* slate. icons — preview page logic. Data-driven from window.SlateIcons (dist/slate-icons.js). */
(function () {
  'use strict';
  var SI = window.SlateIcons;
  var root = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var EXISTING = 'chat history files image grid mic mic-off sparkles settings search plus chevron-down chevron-right chevron-left arrow-left arrow-up x check alert terminal panel command paperclip share sliders cloud undo redo download external headphones sun moon play pause refresh lock code branch eye copy trash volume volume-off monitor phone-off square expand minimize more folder file rotate shield scissors clipboard select-all pencil'.split(' ');
  var LIGHT = ['light', 'sand'];
  var reduce = function () { return root.getAttribute('data-reduce-motion') === 'on'; };

  /* ---------- brand: port of app.js GLYPHS / wordmarkSVG ---------- */
  var GLYPHS = {
    s: [[0, 1, 1, 1], [1, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 1], [1, 1, 1, 1]],
    l: [[1], [1], [1], [1], [1]],
    a: [[1, 1, 1, 0], [0, 0, 0, 1], [1, 1, 1, 1], [1, 0, 0, 1], [1, 1, 1, 0]],
    t: [[1, 0, 0], [1, 0, 0], [1, 1, 1], [1, 0, 0], [0, 1, 1]],
    e: [[1, 1, 1, 0], [1, 0, 0, 1], [1, 1, 1, 1], [1, 0, 0, 0], [0, 1, 1, 1]],
    '.': [[0], [0], [0], [0], [1]]
  };
  var BLEED = 0.035;
  function wordmarkSVG(chars, label) {
    var x0 = 0, rects = '', size = (1 + BLEED * 2).toFixed(3);
    chars.forEach(function (ch) {
      var m = GLYPHS[ch], w = m[0].length;
      for (var r = 0; r < 5; r++) for (var c = 0; c < w; c++) if (m[r][c]) {
        rects += '<rect x="' + (x0 + c - BLEED).toFixed(3) + '" y="' + (r - BLEED).toFixed(3) + '" width="' + size + '" height="' + size + '" fill="currentColor"' + (ch === '.' ? ' class="wm-dot"' : '') + '/>';
      }
      x0 += w + 1;
    });
    return '<svg viewBox="0 0 ' + (x0 - 1) + ' 5" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '" shape-rendering="geometricPrecision">' + rects + '</svg>';
  }
  $('#wordmark').innerHTML = wordmarkSVG(['s', 'l', 'a', 't', 'e', '.'], 'slate.');

  if (!SI) {
    $('#main').innerHTML = '<section class="sec"><h2>dist/ not found</h2><p class="lede">Run <code>node tools/build.mjs --lenient</code> in <code>icons/</code>, then reload.</p></section>';
    return;
  }

  /* ---------- helpers ---------- */
  var STATIC = SI.names('static'), ANIM = SI.names('animated'), PIXEL = SI.names('pixel');
  var isStatic = function (n) { return STATIC.indexOf(n) !== -1; };
  function pick(names) { names = [].concat(names); for (var i = 0; i < names.length; i++) if (SI.has(names[i])) return names[i]; return null; }
  /** Icon markup for the first available name; dashed placeholder when none is built yet. */
  function ic(names, cls, opts) {
    var n = pick(names);
    if (!n) return '<span class="missing-ic" title="Not built yet: ' + esc([].concat(names).join(' / ')) + '"></span>';
    return SI.html(n, cls || 'icon', opts);
  }
  function stat(name, cls) { return SI.has(name) && isStatic(name) ? SI.html(name, cls || 'icon', { static: true }) : ic(name, cls); }
  var STROKE_PTS = [[11, 2.05], [12, 1.95], [13, 1.85], [14, 1.75], [16, 1.6], [20, 1.55], [24, 1.5], [32, 1.4], [48, 1.35]];
  function strokeFor(px) {
    for (var i = 1; i < STROKE_PTS.length; i++) {
      var a = STROKE_PTS[i - 1], b = STROKE_PTS[i];
      if (px <= b[0]) return +(a[1] + (b[1] - a[1]) * (px - a[0]) / (b[0] - a[0])).toFixed(3);
    }
    return 1.35;
  }
  var toastT;
  function toast(msg) { var t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, 1600); }
  function copyText(txt) {
    var done = function () { toast('Copied to clipboard'); };
    var fallback = function () {
      var ta = document.createElement('textarea'); ta.value = txt; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) { toast('Copy failed'); } ta.remove();
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(done, fallback); else fallback();
  }
  function hoverPulse(svg) {
    if (!svg) return;
    svg.classList.remove('si-hover'); void svg.getBoundingClientRect(); svg.classList.add('si-hover');
    clearTimeout(svg._hp); svg._hp = setTimeout(function () { svg.classList.remove('si-hover'); }, 1400);
  }
  function restart(svg) { // restart a loop/pixel icon by re-creating it
    if (!svg) return svg;
    var fresh = SI.el(svg.getAttribute('data-si'), svg.getAttribute('class').replace(/\s*\bsi\b.*$/, '') || undefined, { state: svg.getAttribute('data-state') || undefined });
    svg.replaceWith(fresh); return fresh;
  }
  function act(svg) { // the natural "demo" action for an animated icon
    var m = SI.meta(svg.getAttribute('data-si')) || {};
    if (m.trigger === 'state') SI.toggle(svg);
    else if (m.trigger === 'once') SI.play(svg);
    else if (m.trigger === 'hover') hoverPulse(svg);
    else if (m.kind === 'pixel') restart(svg);
    else SI.pause(svg, !svg.classList.contains('si-paused'));
  }
  /* Inline animated SVGs carry mask/clipPath ids. With many copies on one page, url(#id) resolves to the
     FIRST copy in the document; if that copy is display:none (filtered tile, closed menu) Chrome drops the
     mask on every copy. Give each inserted instance its own ids. (Runtime candidate: SlateIcons.html.) */
  var uid = 0;
  function uniqIds(svg) {
    var ided = svg.querySelectorAll('[id]'); if (!ided.length) return;
    var n = ++uid, map = {};
    for (var i = 0; i < ided.length; i++) { var o = ided[i].id; map[o] = o + '-u' + n; ided[i].id = map[o]; }
    var refs = svg.querySelectorAll('[mask], [clip-path]');
    for (var j = 0; j < refs.length; j++) ['mask', 'clip-path'].forEach(function (a) {
      var v = refs[j].getAttribute(a); if (v) refs[j].setAttribute(a, v.replace(/url\(#([^)]+)\)/, function (m, id) { return map[id] ? 'url(#' + map[id] + ')' : m; }));
    });
  }
  function uniqAll(root) { if (root.matches && root.matches('svg.si')) uniqIds(root); else if (root.querySelectorAll) $$('svg.si', root).forEach(uniqIds); }
  if ('MutationObserver' in window) new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(function (nd) { if (nd.nodeType === 1) uniqAll(nd); }); }); }).observe(document.body, { childList: true, subtree: true });
  // static icons inside chrome
  $$('[data-icon]').forEach(function (n) { n.innerHTML = stat(n.getAttribute('data-icon')); });

  /* ---------- settings (persisted) ---------- */
  var KEY = 'slate-icons-preview';
  var prefs = {};
  try { prefs = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { prefs = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (e) { /* file:// may block storage */ } }
  var themeListeners = [];
  function setTheme(t) {
    root.setAttribute('data-theme', t); prefs.theme = t; save();
    $$('#themeSeg [data-theme-set]').forEach(function (b) { b.setAttribute('aria-checked', String(b.getAttribute('data-theme-set') === t)); });
    themeListeners.forEach(function (f) { f(t); });
  }
  function setSize(px) {
    px = Math.max(11, Math.min(48, +px || 24)); prefs.size = px; save();
    root.style.setProperty('--sz', px + 'px'); root.style.setProperty('--icon-stroke-sz', strokeFor(px));
    $('#size').value = px; $('#sizeOut').textContent = px + 'px';
  }
  function setReduce(on) { root.setAttribute('data-reduce-motion', on ? 'on' : 'off'); $('#rm').checked = on; prefs.reduce = on; save(); }
  $('#themeSeg').addEventListener('click', function (e) { var b = e.target.closest('[data-theme-set]'); if (b) setTheme(b.getAttribute('data-theme-set')); });
  segKeys($('#themeSeg'));
  $('#size').addEventListener('input', function (e) { setSize(e.target.value); });
  $('#rm').addEventListener('change', function (e) { setReduce(e.target.checked); });
  setTheme(prefs.theme || 'dark');
  setSize(prefs.size || 24);
  setReduce(prefs.reduce != null ? prefs.reduce : !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches));

  function segKeys(seg) { // arrow-key roving for radiogroups
    seg.addEventListener('keydown', function (e) {
      if (['ArrowLeft', 'ArrowRight'].indexOf(e.key) === -1) return;
      var bs = $$('button', seg), i = bs.indexOf(document.activeElement); if (i < 0) return;
      var n = bs[(i + (e.key === 'ArrowRight' ? 1 : bs.length - 1)) % bs.length]; n.focus(); n.click(); e.preventDefault();
    });
  }

  /* ---------- counts ---------- */
  var appDone = EXISTING.filter(isStatic).length;
  var withHover = ANIM.filter(isStatic).length;
  $('#counts').innerHTML =
    '<div><dt>Static</dt><dd>' + STATIC.length + '</dd></div>' +
    '<div><dt>Animated</dt><dd>' + ANIM.length + (withHover ? ' <small>' + withHover + ' drop-in</small>' : '') + '</dd></div>' +
    '<div><dt>Pixel</dt><dd>' + PIXEL.length + '</dd></div>' +
    '<div><dt>★ App</dt><dd>' + appDone + '<small>/' + EXISTING.length + '</small></dd></div>';
  var cnt = { static: STATIC.length, animated: ANIM.length, pixel: PIXEL.length, existing: appDone + '/' + EXISTING.length };
  $$('[data-count]').forEach(function (s) { s.textContent = cnt[s.getAttribute('data-count')]; });
  $('#ver').textContent = 'v' + (SI.version || '2');
  $('#footInfo').textContent = 'slate-icons v' + (SI.version || '2') + ' · ' + (STATIC.length + ANIM.length + PIXEL.length) + ' entries · rebuild with node tools/build.mjs';

  /* ---------- static grid ---------- */
  var staticGrid = $('#staticGrid');
  staticGrid.innerHTML = STATIC.map(function (n) {
    var ex = EXISTING.indexOf(n) !== -1;
    return '<button type="button" class="tile" data-name="' + n + '" data-ex="' + ex + '" aria-label="' + n + (ex ? ' (app icon)' : ' (new)') + '">' +
      '<span class="badge' + (ex ? '' : ' is-new') + '">' + (ex ? '★' : 'new') + '</span>' +
      '<span class="stage">' + SI.html(n, 'icon', { static: true }) + '</span>' +
      '<span class="tile-name">' + n + '</span></button>';
  }).join('') + '<p class="empty-q" hidden>No static icons match.</p>';
  var pend = EXISTING.filter(function (n) { return !isStatic(n); });
  if (pend.length) { var p = $('#staticPending'); p.hidden = false; p.innerHTML = '<b>Not redesigned yet (' + pend.length + '):</b> ' + pend.join(' · '); }
  staticGrid.addEventListener('click', function (e) { var t = e.target.closest('.tile'); if (t) openDetail(t.getAttribute('data-name'), 'static', t); });
  var staticFilter = 'all';
  $('#staticFilter').addEventListener('click', function (e) {
    var b = e.target.closest('[data-filter]'); if (!b) return;
    staticFilter = b.getAttribute('data-filter');
    $$('#staticFilter button').forEach(function (x) { x.setAttribute('aria-checked', String(x === b)); });
    applySearch();
  });
  segKeys($('#staticFilter'));

  /* ---------- animated, grouped by trigger ---------- */
  var GROUPS = [
    ['loop', 'Loop', 'Runs while mounted. Click to pause / resume.'],
    ['hover', 'Hover', 'Plays when the host button is hovered or focused. Rest pose = the static icon.'],
    ['state', 'State', 'data-state on the svg; transitions between states. Click to cycle.'],
    ['once', 'Once', 'One-shot feedback via SlateIcons.play(el).']
  ];
  var byTrig = {}; ANIM.forEach(function (n) { var t = (SI.meta(n) || {}).trigger || 'loop'; (byTrig[t] = byTrig[t] || []).push(n); });
  $('#animGroups').innerHTML = GROUPS.map(function (g) {
    var list = byTrig[g[0]] || [];
    var allBtn = { loop: 'Pause all', hover: 'Play all', state: 'Cycle all', once: 'Play all' }[g[0]];
    return '<div class="agroup" data-group="' + g[0] + '"><div class="agroup-head"><h3>' + g[1] + '</h3><span class="n">' + list.length + '</span><span class="hint">' + g[2] + '</span>' +
      (list.length ? '<button type="button" class="btn btn-sm" data-all="' + g[0] + '"' + (g[0] === 'loop' ? ' aria-pressed="false"' : '') + '>' + allBtn + '</button>' : '') + '</div>' +
      (list.length ? '<div class="agrid">' + list.map(atile).join('') + '<p class="empty-q" hidden>No ' + g[1].toLowerCase() + ' icons match.</p></div>'
        : '<div class="agrid"><p class="empty-q">No ' + g[1].toLowerCase() + ' icons built yet.</p></div>') + '</div>';
  }).join('');
  function atile(n) {
    var m = SI.meta(n) || {}, ctl = '';
    if (m.trigger === 'state') ctl = (m.states || []).map(function (s, i) { return '<button type="button" class="st-btn" data-st="' + esc(s) + '" aria-pressed="' + (i === 0) + '">' + esc(s) + '</button>'; }).join('');
    else if (m.trigger === 'once') ctl = '<button type="button" class="st-btn" data-do="play">▶ play</button>';
    else if (m.trigger === 'hover') ctl = '<span class="chip">hover / focus</span>';
    else ctl = '<button type="button" class="st-btn" data-do="pause" aria-pressed="false">pause</button>';
    if (m.replaces || isStatic(n)) ctl += '<span class="chip on" title="Can stand in for the static icon">replaces ' + esc(m.replaces || n) + '</span>';
    var label = { state: 'Toggle state', once: 'Play', hover: 'Play hover animation', loop: 'Pause or resume' }[m.trigger] || 'Animate';
    return '<div class="atile si-host" data-name="' + n + '">' +
      '<button type="button" class="stage" aria-label="' + label + ': ' + n + '">' + SI.html(n, 'icon') + '</button>' +
      '<button type="button" class="a-name" title="Details">' + n + '</button>' +
      '<span class="a-use">' + esc(m.use || m.desc || '') + '</span>' +
      '<span class="a-ctl">' + ctl + '</span></div>';
  }
  function syncStateBtns(tile) {
    var svg = $('.stage svg', tile), s = svg && (svg.getAttribute('data-state') || '');
    $$('[data-st]', tile).forEach(function (b, i) { b.setAttribute('aria-pressed', String(b.getAttribute('data-st') === s || (!s && i === 0))); });
  }
  $('#animGroups').addEventListener('click', function (e) {
    var all = e.target.closest('[data-all]');
    if (all) {
      var g = all.getAttribute('data-all'), svgs = $$('[data-group="' + g + '"] .atile:not([hidden]) .stage svg');
      if (g === 'loop') { var on = all.getAttribute('aria-pressed') !== 'true'; all.setAttribute('aria-pressed', String(on)); all.textContent = on ? 'Resume all' : 'Pause all'; svgs.forEach(function (s) { SI.pause(s, on); }); $$('[data-group="loop"] [data-do="pause"]').forEach(function (b) { b.setAttribute('aria-pressed', String(on)); b.textContent = on ? 'resume' : 'pause'; }); }
      else svgs.forEach(act);
      $$('[data-group="' + g + '"] .atile').forEach(syncStateBtns);
      return;
    }
    var tile = e.target.closest('.atile'); if (!tile) return;
    var svg = $('.stage svg', tile), name = tile.getAttribute('data-name');
    if (e.target.closest('.a-name')) return openDetail(name, 'animated', e.target.closest('.a-name'));
    var st = e.target.closest('[data-st]');
    if (st) { SI.setState(svg, st.getAttribute('data-st')); return syncStateBtns(tile); }
    var d = e.target.closest('[data-do]');
    if (d && d.getAttribute('data-do') === 'pause') {
      var p = !svg.classList.contains('si-paused'); SI.pause(svg, p); d.setAttribute('aria-pressed', String(p)); d.textContent = p ? 'resume' : 'pause'; return;
    }
    if (d || e.target.closest('.stage')) {
      var m = SI.meta(name) || {};
      if (m.trigger === 'loop') { var b = $('[data-do="pause"]', tile); if (b) return b.click(); }
      act(svg); syncStateBtns(tile);
    }
  });

  // Auto-demo: cycle states, play one-shots and hovers every ~2.2s
  var demoT = null;
  function demoTick() {
    $$('#animGroups [data-group="state"] .atile:not([hidden]), #animGroups [data-group="once"] .atile:not([hidden]), #animGroups [data-group="hover"] .atile:not([hidden])').forEach(function (t, i) {
      var svg = $('.stage svg', t); if (!svg) return;
      setTimeout(function () { act(svg); syncStateBtns(t); }, (i % 8) * 60);
    });
    $$('#pixelGrid .ptile:not([hidden]) .stage svg').forEach(function (s) { var m = SI.meta(s.getAttribute('data-si')) || {}; if (m.trigger === 'once') SI.play(s); else if (m.trigger === 'hover') hoverPulse(s); });
  }
  function setDemo(on) {
    clearInterval(demoT); demoT = null; $('#autoDemo').checked = on; prefs.demo = on; save();
    if (on) { demoTick(); demoT = setInterval(demoTick, 2200); }
  }
  $('#autoDemo').addEventListener('change', function (e) { setDemo(e.target.checked); });

  /* ---------- pixel glyphs ---------- */
  $('#pixelGrid').innerHTML = PIXEL.length ? PIXEL.map(function (n) {
    var m = SI.meta(n) || {};
    return '<div class="tile ptile" data-name="' + n + '">' +
      '<button type="button" class="ib replay" aria-label="Replay ' + n + '">' + stat('refresh') + '</button>' +
      '<button type="button" class="stage" style="border:0;background:none;color:inherit;padding:0" aria-label="Details: ' + n + '">' + SI.html(n, 'icon') + '</button>' +
      '<span class="tile-name">' + n + '</span><span class="chip">' + esc(m.trigger || 'loop') + '</span></div>';
  }).join('') + '<p class="empty-q" hidden>No pixel glyphs match.</p>' : '<p class="empty-q">No pixel glyphs built yet.</p>';
  $('#pixelGrid').addEventListener('click', function (e) {
    var t = e.target.closest('.ptile'); if (!t) return;
    var svg = $('.stage svg', t);
    if (e.target.closest('.replay')) { var m = SI.meta(t.getAttribute('data-name')) || {}; if (m.trigger === 'once') SI.play(svg); else if (m.trigger === 'hover') hoverPulse(svg); else restart(svg); return; }
    if (e.target.closest('.stage')) openDetail(t.getAttribute('data-name'), 'pixel', e.target.closest('.stage'));
  });
  $('#pixelReplay').addEventListener('click', function () {
    $$('#pixelGrid .ptile .stage svg').forEach(function (s) { var m = SI.meta(s.getAttribute('data-si')) || {}; if (m.trigger === 'once') SI.play(s); else if (m.trigger === 'hover') hoverPulse(s); else restart(s); });
  });

  /* ---------- before / after ---------- */
  var OLD = window.SLATE_OLD_ICONS || [];
  function oldIc(n, cls) { return OLD.indexOf(n) !== -1 ? '<svg class="old-icon ' + cls + '" aria-hidden="true" focusable="false"><use href="#old-i-' + n + '"/></svg>' : '<span class="missing-ic ' + cls + '" title="Not in the old sprite"></span>'; }
  function newIc(n, cls) { return isStatic(n) ? SI.html(n, 'icon ' + cls, { static: true }) : '<span class="missing-ic ' + cls + '" title="Not redesigned yet"></span>'; }
  $('#cmpGrid').innerHTML = EXISTING.map(function (n) {
    var done = isStatic(n);
    return '<div class="cmp-card' + (done ? '' : ' pending-new') + '" data-name="' + n + '"><h4>' + n + (done ? '' : ' <span class="chip">pending</span>') + (OLD.indexOf(n) === -1 ? ' <span class="chip on">was missing</span>' : '') + '</h4>' +
      '<div class="cmp-side"><span class="row">' + oldIc(n, 's16') + oldIc(n, 's13') + '</span><span class="cap">old</span></div>' +
      '<div class="cmp-side new"><span class="row">' + newIc(n, 's16') + newIc(n, 's13') + '</span><span class="cap">new</span></div></div>';
  }).join('');
  $('#cmpBg').addEventListener('click', function (e) {
    var b = e.target.closest('[data-bg]'); if (!b) return;
    $$('#cmpBg button').forEach(function (x) { x.setAttribute('aria-checked', String(x === b)); });
    $('#cmpGrid').classList.toggle('as-row', b.getAttribute('data-bg') === 'row');
  });
  segKeys($('#cmpBg'));

  /* ---------- search ---------- */
  function hay(n) { var m = SI.meta(n) || {}; return (n + ' ' + (m.tags || []).join(' ') + ' ' + (m.desc || '') + ' ' + (m.use || '') + ' ' + (m.trigger || '')).toLowerCase(); }
  function applySearch() {
    var q = $('#q').value.trim().toLowerCase(), terms = q.split(/\s+/).filter(Boolean);
    var hit = function (n) { var h = hay(n); return terms.every(function (t) { return h.indexOf(t) !== -1; }); };
    $$('#staticGrid .tile').forEach(function (t) {
      var ex = t.getAttribute('data-ex') === 'true';
      var okF = staticFilter === 'all' || (staticFilter === 'existing') === ex;
      t.hidden = !(okF && hit(t.getAttribute('data-name')));
    });
    $$('#animGroups .atile, #pixelGrid .ptile, #cmpGrid .cmp-card').forEach(function (t) { t.hidden = !hit(t.getAttribute('data-name')); });
    $$('.grid, .agrid').forEach(function (g) {
      var e = $(':scope > .empty-q', g), items = $$(':scope > .tile, :scope > .atile', g);
      if (e && items.length) e.hidden = items.some(function (i) { return !i.hidden; });
    });
  }
  $('#q').addEventListener('input', applySearch);
  $('#q').addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.target.value = ''; applySearch(); } });
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && !/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName) && !$('#detail').open) { e.preventDefault(); $('#q').focus(); }
  });

  /* ---------- detail dialog ---------- */
  var dlg = $('#detail'), dCur = null, dList = [], dKind = 'static', dReturn = null;
  function visibleList(kind) {
    var sel = kind === 'static' ? '#staticGrid .tile' : kind === 'pixel' ? '#pixelGrid .ptile' : '#animGroups .atile';
    return $$(sel).filter(function (t) { return !t.hidden; }).map(function (t) { return t.getAttribute('data-name'); });
  }
  function openDetail(name, kind, from) {
    dKind = kind; dList = visibleList(kind); dReturn = from || document.activeElement;
    renderDetail(name);
    if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); }
    $('#dClose').focus();
  }
  function renderDetail(name) {
    dCur = name;
    var m = SI.meta(name) || {}, anim = dKind !== 'static' && SI.isAnimated(name), pixel = m.kind === 'pixel';
    var ex = EXISTING.indexOf(name) !== -1;
    $('#dTitle').textContent = name;
    $('#dKind').textContent = (pixel ? 'Pixel glyph' : anim ? 'Animated · ' + (m.trigger || '') : 'Static') + (ex ? ' · ★ app icon' : ' · new') + ' · ' + (dList.indexOf(name) + 1) + '/' + dList.length;
    var sizes = pixel ? [64, 48, 32, 24, 16] : [48, 24, 16, 13, 11];
    $('#dSizes').innerHTML = sizes.map(function (s) {
      var cls = 'icon icon-' + s;
      var mk = pixel ? SI.html(name, 'icon').replace('class="icon ', 'style="width:' + s + 'px;height:' + s + 'px" class="icon ') : anim ? SI.html(name, cls) : SI.html(name, cls, { static: true });
      return '<div class="d-size"><span class="box">' + mk + '</span><span class="cap">' + s + 'px</span></div>';
    }).join('');
    var ctrl = '';
    if (anim) {
      if (m.trigger === 'state') ctrl = (m.states || []).map(function (s, i) { return '<button type="button" class="btn btn-sm" data-dst="' + esc(s) + '" aria-pressed="' + (i === 0) + '">' + esc(s) + '</button>'; }).join('');
      else if (m.trigger === 'once') ctrl = '<button type="button" class="btn btn-sm" data-dact="play">Play</button>';
      else if (m.trigger === 'hover') ctrl = '<button type="button" class="btn btn-sm" data-dact="hover">Play hover</button><span class="chip">or hover this dialog\'s icons</span>';
      else ctrl = '<button type="button" class="btn btn-sm" data-dact="pause" aria-pressed="false">Pause</button>';
    }
    if (dKind === 'static' && SI.isAnimated(name)) ctrl += '<button type="button" class="btn btn-sm" data-dswap="animated">View hover drop-in</button>';
    if (dKind === 'animated' && isStatic(name)) ctrl += '<button type="button" class="btn btn-sm" data-dswap="static">View static</button>';
    $('#dCtrl').innerHTML = ctrl;
    $('#dDesc').textContent = m.desc || (isStatic(name) ? '' : 'No description.');
    var rows = [];
    if (m.use) rows.push(['Use', esc(m.use)]);
    if (m.states && m.states.length) rows.push(['States', m.states.map(function (s) { return '<span class="chip">' + esc(s) + '</span>'; }).join('')]);
    if (m.replaces) rows.push(['Replaces', '<span class="chip on">' + esc(m.replaces) + '</span>']);
    if (m.tags && m.tags.length) rows.push(['Tags', m.tags.map(function (t) { return '<span class="chip">' + esc(t) + '</span>'; }).join('')]);
    if (ex && !pixel) rows.push(['Before', oldIc(name, 's16') + ' <span class="chip">old</span> &nbsp;' + newIc(name, 's16') + ' <span class="chip on">new</span>']);
    $('#dMeta').innerHTML = rows.map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>'; }).join('');
    $$('#dMeta .old-icon, #dMeta .icon').forEach(function (s) { s.style.width = s.style.height = '16px'; });
    var markup = anim ? SI.html(name) : '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
    var js = "SlateIcons.html('" + name + "')" + (anim ? { state: "\nSlateIcons.setState(el, '" + ((m.states || [])[1] || 'on') + "')  // or SlateIcons.toggle(el)", once: '\nSlateIcons.play(el)', loop: '\nSlateIcons.pause(el, true)  // pause / resume', hover: "\n// plays on :hover / :focus-visible of its button, or add .si-hover" }[m.trigger] || '' : '');
    var placeholder = '<svg data-si="' + name + '"></svg>  <!-- then SlateIcons.hydrate() -->';
    $('#dCode').innerHTML = [['Markup', markup], ['JavaScript', js], ['Placeholder', placeholder]].map(function (c, i) {
      return '<div class="code"><div class="cap">' + c[0] + '<button type="button" class="ib" data-copy="' + i + '" aria-label="Copy ' + c[0] + '">' + ic(['copy-check', 'copy'], 'icon') + '</button></div><pre>' + esc(c[1]) + '</pre></div>';
    }).join('');
    $('#dCode')._src = [markup, js, placeholder];
    $$('#dCode .ib .icon, #dCode .ib .si').forEach(function (s) { s.style.width = s.style.height = '14px'; });
  }
  dlg.addEventListener('click', function (e) {
    if (e.target === dlg) return dlg.close();
    var c = e.target.closest('[data-copy]');
    if (c) {
      copyText($('#dCode')._src[+c.getAttribute('data-copy')]);
      var s = $('svg.si', c); if (s && SI.meta(s.getAttribute('data-si')).trigger === 'state') { SI.setState(s, 'copied'); setTimeout(function () { SI.setState(s, (SI.meta('copy-check').states || ['idle'])[0]); }, 1500); }
      return;
    }
    var svgs = $$('#dSizes svg.si');
    var st = e.target.closest('[data-dst]');
    if (st) { svgs.forEach(function (s) { SI.setState(s, st.getAttribute('data-dst')); }); $$('#dCtrl [data-dst]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === st)); }); return; }
    var a = e.target.closest('[data-dact]');
    if (a) {
      var k = a.getAttribute('data-dact');
      if (k === 'play') svgs.forEach(function (s) { SI.play(s); });
      if (k === 'hover') svgs.forEach(hoverPulse);
      if (k === 'pause') { var on = a.getAttribute('aria-pressed') !== 'true'; a.setAttribute('aria-pressed', String(on)); a.textContent = on ? 'Resume' : 'Pause'; svgs.forEach(function (s) { SI.pause(s, on); }); }
      return;
    }
    var sw = e.target.closest('[data-dswap]');
    if (sw) { dKind = sw.getAttribute('data-dswap'); dList = visibleList(dKind); if (dList.indexOf(dCur) === -1) dList.unshift(dCur); renderDetail(dCur); return; }
    if (e.target.closest('#dClose')) return dlg.close();
    if (e.target.closest('#dPrev')) return step(-1);
    if (e.target.closest('#dNext')) return step(1);
    var size = e.target.closest('.d-size svg.si'); if (size) act(size);
  });
  function step(d) { if (!dList.length) return; var i = dList.indexOf(dCur); renderDetail(dList[(i + d + dList.length) % dList.length]); }
  dlg.addEventListener('keydown', function (e) {
    if (e.target.closest('pre')) return;
    if (e.key === 'ArrowRight') { step(1); e.preventDefault(); } else if (e.key === 'ArrowLeft') { step(-1); e.preventDefault(); }
  });
  dlg.addEventListener('close', function () { if (dReturn && dReturn.focus) dReturn.focus(); });

  /* ---------- section nav highlight ---------- */
  if ('IntersectionObserver' in window) {
    var links = $$('.tabs a');
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) links.forEach(function (l) { l.setAttribute('aria-current', String(l.getAttribute('href') === '#' + en.target.id)); }); });
    }, { rootMargin: '-30% 0px -60% 0px' });
    $$('.sec').forEach(function (s) { io.observe(s); });
  }

  /* =====================================================================
     In-context mockup
     ===================================================================== */
  var mono = wordmarkSVG(['s', '.'], 'Slate');
  var THREADS = [
    ['status-running', 'Refactor auth middleware', 'running · 3 files', 'now', true],
    ['status-approval', 'Migrate settings to SQLite', 'needs approval', '2m'],
    ['status-failed', 'Fix flaky e2e on CI', 'failed · exit 1', '14m'],
    ['status-unread', 'Design review notes', '2 new replies', '1h'],
    ['status-done', 'Voice mode polish', 'done · merged', '3h']
  ];
  $('#mock').innerHTML =
    '<div class="mk" role="region" aria-label="Slate window mockup">' +
      '<div class="mk-title">' +
        '<span class="mk-mono" aria-hidden="true">' + mono + '</span>' +
        '<span class="mk-menu"><span>File' + stat('chevron-down') + '</span><span>View' + stat('chevron-down') + '</span><span>Session' + stat('chevron-down') + '</span></span>' +
        '<span class="mk-crumb">' + stat('branch') + '<b>slate</b><span>/</span><span>main</span></span>' +
        '<span class="mk-tb">' +
          '<button type="button" class="mk-win" id="mkTheme" aria-label="Toggle light / dark">' + ic(['theme-toggle', 'moon']) + '</button>' +
          '<button type="button" class="mk-win" aria-label="Toggle panel">' + ic(['panel']) + '</button>' +
          '<span class="sep"></span>' +
          '<button type="button" class="mk-win" aria-label="Minimize">' + ic(['window-minimize', 'minimize']) + '</button>' +
          '<button type="button" class="mk-win" id="mkMax" aria-label="Maximize">' + ic(['window-toggle', 'window-maximize', 'expand']) + '</button>' +
          '<button type="button" class="mk-win close" aria-label="Close window">' + ic(['window-close', 'x']) + '</button>' +
        '</span>' +
      '</div>' +
      '<div class="mk-body">' +
        '<nav class="mk-rail" aria-label="Rail">' +
          [['chat', 'Chat', 1], ['history', 'History'], ['files', 'Files'], ['search', 'Search'], ['branch', 'Source control'], ['grid', 'Apps']].map(function (r) {
            return '<button type="button" class="rb' + (r[2] ? ' active' : '') + '" aria-label="' + r[1] + '"' + (r[2] ? ' aria-current="page"' : '') + '>' + ic(r[0]) + (r[0] === 'history' ? '<span class="dot"></span>' : '') + '</button>';
          }).join('') +
          '<span class="grow"></span>' +
          '<button type="button" class="rb" aria-label="Settings">' + ic('settings') + '</button>' +
        '</nav>' +
        '<aside class="mk-drawer" aria-label="Threads">' +
          '<div class="mk-dh"><span class="lbl">Threads</span><span class="acts"><button type="button" class="ib" aria-label="Filter">' + ic(['filter', 'sliders']) + '</button><button type="button" class="ib" aria-label="New thread">' + stat('plus') + '</button></span></div>' +
          THREADS.map(function (t) {
            return '<button type="button" class="trow' + (t[4] ? ' active' : '') + '">' + ic([t[0], 'chat']) + '<span class="t">' + t[1] + '<small>' + t[2] + '</small></span><span class="tm">' + t[3] + '</span></button>';
          }).join('') +
          '<div class="mk-sep">Pinned</div>' +
          '<button type="button" class="trow">' + ic(['pin', 'bookmark']) + '<span class="t">Release checklist<small>v0.9 · 12 items</small></span><span class="tm">2d</span></button>' +
          '<button type="button" class="trow">' + ic(['pin', 'bookmark']) + '<span class="t">Tauri window plan<small>draft</small></span><span class="tm">5d</span></button>' +
        '</aside>' +
        '<section class="mk-main" aria-label="Conversation">' +
          '<div class="mk-thread">' +
            '<div class="msg-user">Can you move the session check into a middleware and add a test?</div>' +
            '<div class="msg-ai"><div class="msg-meta">' + ic(['sparkles']) + 'Slate · Opus 5.5</div>' +
              '<p>Done. I extracted <code>requireSession()</code> into <code>src/auth/middleware.ts</code> and wired it into the router. Unauthenticated requests now return <code>401</code> before hitting handlers.</p>' +
              '<p>Added <code>middleware.test.ts</code> with three cases — all passing locally.</p>' +
              '<div class="msg-acts">' +
                '<button type="button" class="ma" id="maCopy" aria-label="Copy message">' + ic(['copy-check', 'copy']) + '</button>' +
                '<button type="button" class="ma" aria-label="Edit">' + ic('pencil') + '</button>' +
                '<button type="button" class="ma" aria-label="Regenerate">' + ic('refresh') + '</button>' +
                '<button type="button" class="ma" aria-label="Undo changes">' + ic(['undo-once', 'undo']) + '</button>' +
                '<button type="button" class="ma" id="maThumb" aria-label="Good response" aria-pressed="false">' + ic(['thumb-toggle', 'thumbs-up']) + '</button>' +
              '</div></div>' +
            '<div class="stream-row" id="streamRow" hidden>' + ic(['streaming', 'typing', 'spinner']) + '<span>Writing a response…</span></div>' +
          '</div>' +
          '<div class="mk-composer-wrap"><div class="composer">' +
            '<textarea class="composer-in" rows="2" aria-label="Message" placeholder="Ask Slate…  @ to add files, / for skills"></textarea>' +
            '<div class="composer-bar">' +
              '<button type="button" class="cb" aria-label="Mention a file">' + ic(['at-sign']) + '<span class="t">file</span></button>' +
              '<button type="button" class="cb" aria-label="Run a skill">' + ic(['slash', 'command']) + '<span class="t">skill</span></button>' +
              '<button type="button" class="cb" aria-label="Attach">' + ic(['paperclip']) + '<span class="t">Attach</span></button>' +
              '<button type="button" class="cb" aria-label="Command palette">' + ic(['command']) + '<span class="k">⌘K</span></button>' +
              '<span class="grow"></span>' +
              '<button type="button" class="cb model" id="mkModel" aria-label="Model and context usage">' + ic(['context-ring', 'progress-ring', 'gauge']) + '<span>Opus 5.5</span>' + stat('chevron-down') + '</button>' +
              '<button type="button" class="voice-btn" id="mkVoice" aria-label="Voice mode">' + ic(['voice-wave', 'audio-lines', 'mic']) + '</button>' +
              '<button type="button" class="send" id="mkSend" aria-label="Send">' + ic(['send-stop', 'arrow-up']) + '</button>' +
            '</div></div></div>' +
        '</section>' +
        '<aside class="mk-insp" aria-label="Inspector">' +
          '<div class="insp-tabs"><span class="on">' + ic(['diff', 'code']) + 'Review</span><span>' + ic(['files']) + 'Files</span><span>' + ic(['terminal']) + 'Terminal</span></div>' +
          '<div class="insp-body">' +
            '<div class="file-card"><div class="fh">' + ic(['file-code', 'file']) + 'src/auth/middleware.ts<span class="st"><span class="a">+24</span> <span class="d">−3</span></span></div>' +
              '<div class="diff"><div>  import { getSession } from "./session";</div><div class="add">+ export function requireSession(req, res, next) {</div><div class="add">+   if (!getSession(req)) return res.status(401).end();</div><div class="add">+   next();</div><div class="add">+ }</div><div class="del">- // TODO: check session in each handler</div></div></div>' +
            '<div class="file-card"><div class="fh">' + ic(['file-code', 'file']) + 'src/auth/middleware.test.ts<span class="st"><span class="a">+41</span></span></div>' +
              '<div class="diff"><div class="add">+ it("rejects missing session", async () =&gt; {</div><div class="add">+   expect(res.status).toBe(401);</div></div></div>' +
            '<div class="review-note" id="reviewNote">' + ic(['status-approval', 'alert']) + '<span>2 files changed · awaiting review</span></div>' +
            '<div class="review">' +
              '<button type="button" class="btn" data-review="changes">' + ic('pencil') + 'Changes</button>' +
              '<button type="button" class="btn" data-review="reject">' + ic('x') + 'Reject</button>' +
              '<button type="button" class="btn primary" data-review="approve">' + ic('check') + 'Approve</button>' +
            '</div>' +
          '</div>' +
        '</aside>' +
      '</div>' +
    '</div>' +
    '<div class="mk-row">' +
      '<div class="panel"><p class="eyebrow">Voice pill</p><div class="vpill-stage">' +
        '<div class="vpill" role="group" aria-label="Voice session">' +
          '<span class="orb">' + ic(['voice-orb', 'listening', 'voice-wave', 'audio-lines']) + '</span>' +
          '<span class="vt"><b id="vLabel">Listening</b><small id="vTime">00:42</small></span>' +
          '<button type="button" class="vb" id="vMic" aria-label="Mute microphone" aria-pressed="false">' + ic(['mic-toggle', 'mic']) + '</button>' +
          '<button type="button" class="vb end" id="vEnd" aria-label="End voice session">' + ic('phone-off') + '</button>' +
        '</div></div></div>' +
      '<div class="panel"><p class="eyebrow">Empty state</p><div class="empty">' +
        '<button type="button" class="glyph" id="emptyGlyph" style="border:0;background:none;color:inherit;padding:0" aria-label="Replay glyph">' + ic(['empty-chat', 'welcome', 'history-empty'].concat(PIXEL)) + '</button>' +
        '<h4>No threads yet</h4><p>Start a conversation, or drop a folder here to give Slate some context.</p>' +
        '<button type="button" class="btn">' + stat('plus') + 'New thread</button>' +
      '</div></div>' +
    '</div>';

  // wire mockup interactions
  var mk = $('#mock');
  var svgIn = function (sel) { return $(sel + ' svg.si', mk); };
  var themeSvg = svgIn('#mkTheme');
  function syncThemeIcon(t) { if (themeSvg && (SI.meta('theme-toggle') || {}).states) SI.setState(themeSvg, LIGHT.indexOf(t) !== -1 ? 'light' : 'dark'); }
  themeListeners.push(syncThemeIcon); syncThemeIcon(root.getAttribute('data-theme'));
  $('#mkTheme').addEventListener('click', function () {
    var t = root.getAttribute('data-theme'), light = LIGHT.indexOf(t) !== -1;
    setTheme(light ? (prefs.lastDark || 'dark') : (prefs.lastLight || 'light'));
  });
  themeListeners.push(function (t) { if (LIGHT.indexOf(t) !== -1) prefs.lastLight = t; else prefs.lastDark = t; save(); });
  $('#mkMax').addEventListener('click', function () { var s = svgIn('#mkMax'); if (s) SI.toggle(s); this.setAttribute('aria-label', this.getAttribute('aria-label') === 'Maximize' ? 'Restore' : 'Maximize'); });
  $('#maCopy').addEventListener('click', function () {
    var s = svgIn('#maCopy'); if (!s) return;
    var m = SI.meta(s.getAttribute('data-si')) || {};
    if (m.trigger === 'state') { SI.setState(s, m.states[1] || 'copied'); clearTimeout(s._t); s._t = setTimeout(function () { SI.setState(s, m.states[0]); }, 1600); }
    toast('Message copied');
  });
  $('#maThumb').addEventListener('click', function () { var s = svgIn('#maThumb'); var on = this.getAttribute('aria-pressed') !== 'true'; this.setAttribute('aria-pressed', String(on)); if (s) SI.setState(s, on ? 'on' : 'off'); });
  $$('.ma', mk).forEach(function (b) { if (!b.id) b.addEventListener('click', function () { var s = $('svg.si', b); if (s && (SI.meta(s.getAttribute('data-si')) || {}).trigger === 'once') SI.play(s); }); });
  var sendT;
  function setSend(stop) {
    var b = $('#mkSend'), s = svgIn('#mkSend');
    b.setAttribute('aria-label', stop ? 'Stop generating' : 'Send'); b.setAttribute('data-state', stop ? 'stop' : 'send');
    if (s) SI.setState(s, stop ? 'stop' : 'send');
    $('#streamRow').hidden = !stop;
    clearTimeout(sendT); if (stop) sendT = setTimeout(function () { setSend(false); }, 5200);
  }
  $('#mkSend').setAttribute('data-state', 'send');
  $('#mkSend').addEventListener('click', function () { setSend(this.getAttribute('data-state') !== 'stop'); });
  var ctxSteps = [0.32, 0.62, 0.9], ctxI = 1;
  function setCtx() {
    var s = svgIn('#mkModel'); if (!s) return;
    s.style.setProperty('--si-progress', ctxSteps[ctxI]); s.classList.toggle('is-high', ctxSteps[ctxI] >= 0.85);
    $('#mkModel').setAttribute('title', 'Context ' + Math.round(ctxSteps[ctxI] * 100) + '% used — click to cycle');
  }
  setCtx();
  $('#mkModel').addEventListener('click', function () { ctxI = (ctxI + 1) % ctxSteps.length; setCtx(); });
  $('#mkVoice').addEventListener('click', function () { var s = svgIn('#mkVoice'); if (s && (SI.meta(s.getAttribute('data-si')) || {}).trigger === 'loop') SI.pause(s, !s.classList.contains('si-paused')); });
  // voice pill
  var vSec = 42, vMuted = false, vEnded = false;
  setInterval(function () { if (vEnded) return; vSec++; $('#vTime').textContent = ('0' + Math.floor(vSec / 60)).slice(-2) + ':' + ('0' + vSec % 60).slice(-2); }, 1000);
  $('#vMic').addEventListener('click', function () {
    vMuted = !vMuted; var s = svgIn('#vMic');
    this.setAttribute('aria-pressed', String(vMuted)); this.setAttribute('aria-label', vMuted ? 'Unmute microphone' : 'Mute microphone');
    if (s) SI.setState(s, vMuted ? 'muted' : 'live');
    $('#vLabel').textContent = vMuted ? 'Muted' : 'Listening';
    var orb = $('.vpill .orb svg.si', mk); if (orb) SI.pause(orb, vMuted);
  });
  $('#vEnd').addEventListener('click', function () {
    vEnded = true; $('#vLabel').textContent = 'Call ended'; var orb = $('.vpill .orb svg.si', mk); if (orb) SI.pause(orb, true);
    setTimeout(function () { vEnded = false; vSec = 0; $('#vLabel').textContent = vMuted ? 'Muted' : 'Listening'; if (orb && !vMuted) SI.pause(orb, false); }, 1800);
  });
  $('#emptyGlyph').addEventListener('click', function () { var s = $('svg.si', this); if (!s) return; var m = SI.meta(s.getAttribute('data-si')) || {}; if (m.trigger === 'once') SI.play(s); else restart(s); });
  // inspector review
  mk.addEventListener('click', function (e) {
    var b = e.target.closest('[data-review]'); if (!b) return;
    var k = b.getAttribute('data-review');
    var map = { approve: [['approved', 'check-draw', 'status-done', 'check'], 'Approved · applying 2 files', 'si-tone-ok'], reject: [['x-draw', 'error', 'status-failed', 'x'], 'Rejected · changes discarded', 'si-tone-danger'], changes: [['pencil'], 'Requested changes · agent notified', ''] }[k];
    var note = $('#reviewNote');
    note.innerHTML = ic(map[0], 'icon ' + map[2]) + '<span>' + map[1] + '</span>';
    var s = $('svg.si', note); if (s && (SI.meta(s.getAttribute('data-si')) || {}).trigger === 'once') SI.play(s);
  });

  /* ---------- go ---------- */
  applySearch();
  if (prefs.demo) setDemo(true);
  window.__slatePreview = { setTheme: setTheme, setSize: setSize, setReduce: setReduce, setDemo: setDemo, openDetail: openDetail };
})();
