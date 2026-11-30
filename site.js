/* Renders content.md into the page. You never need to edit this file. */
(function () {
  var PAGE = document.body.dataset.page || 'home';
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(id) { return document.getElementById(id); }

  /* ---------- tiny Markdown reader ---------- */
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function inline(s) {
    s = esc(s);
    s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '<img alt="$1" src="$2">');
    s = s.replace(/\[`([^`\]]+)`\]\(([^)\s]+)\)/g, '<a class="tag out" href="$2">$1</a>');
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');
    s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    return s;
  }
  function plain(s) { return s.replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1').replace(/[*`]/g, ''); }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  var LINKS_ONLY = /^(\[[^\]]+\]\([^)\s]+\)\s*)+$/;

  /* Split content.md into: header block, and sections [{title, id, body}] */
  function parse(md) {
    md = md.replace(/\r/g, '').replace(/<!--[\s\S]*?-->/g, '');
    var parts = md.split(/^##\s+/m), head = parts.shift();
    return { head: head, sections: parts.map(function (p) {
      var nl = p.indexOf('\n'), title = (nl < 0 ? p : p.slice(0, nl)).trim();
      return { title: title, id: slug(title), body: nl < 0 ? '' : p.slice(nl + 1) };
    }) };
  }

  /* News section -> list of items (highlighted dialogues + plain lines) */
  function newsItems(body) {
    var items = [], quote = null;
    function endQuote() {
      if (!quote) return;
      var d = { hl: true, date: '', pages: [], links: [] };
      quote.forEach(function (l) {
        if (LINKS_ONLY.test(l)) { l.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, t, u) { d.links.push([t, u]); }); return; }
        var m = l.match(/^\*\*([^*]+)\*\*\s*[·\-–:]?\s*(.*)$/);
        if (!d.pages.length && m) { d.date = m[1].trim(); l = m[2]; }
        if (l) d.pages.push(plain(l));
      });
      if (d.pages.length) items.push(d);
      quote = null;
    }
    body.split('\n').forEach(function (line) {
      var m;
      if ((m = line.match(/^>\s?(.*)$/))) { if (!quote) quote = []; if (m[1].trim()) quote.push(m[1].trim()); return; }
      endQuote();
      if ((m = line.match(/^\s*[-*]\s+(.*)$/))) {
        var t = m[1], dm = t.match(/^\*\*([^*]+)\*\*\s*[·\-–:]?\s*(.*)$/);
        items.push({ hl: false, date: dm ? dm[1].trim() : '', html: inline(dm ? dm[2] : t) });
      } else if (/^\s{2,}\S/.test(line) && items.length && !items[items.length - 1].hl) {
        items[items.length - 1].html += ' ' + inline(line.trim());
      }
    });
    endQuote();
    return items;
  }

  /* Generic blocks for every other section */
  function blocks(md) {
    var out = [], para = [], list = null;
    function flush() {
      if (para.length) { out.push('<p>' + para.map(inline).join('\n') + '</p>'); para = []; }
      if (list) { out.push('<' + list.t + '>' + list.items.map(function (i) { return '<li>' + inline(i) + '</li>'; }).join('') + '</' + list.t + '>'); list = null; }
    }
    md.split('\n').forEach(function (line) {
      var m;
      if (!line.trim()) return flush();
      if ((m = line.match(/^(#{3})\s+(.*)$/))) { flush(); out.push('<h3>' + inline(m[2].trim()) + '</h3>'); }
      else if ((m = line.match(/^\s*([-*]|\d+\.)\s+(.*)$/))) {
        var type = /\d/.test(m[1]) ? 'ol' : 'ul';
        if (para.length || (list && list.t !== type)) flush();
        if (!list) list = { t: type, items: [] };
        list.items.push(m[2]);
      } else if (list && /^\s{2,}\S/.test(line)) { list.items[list.items.length - 1] += ' ' + line.trim(); }
      else { if (list) flush(); para.push(line.trim()); }
    });
    flush();
    return out.join('\n');
  }

  var NAME = '';
  function header(md) {
    var subs = [], btns = '', photo = '';
    md.split('\n').forEach(function (line) {
      line = line.trim(); if (!line) return;
      var m;
      if ((m = line.match(/^#\s+(.*)$/))) NAME = m[1];
      else if ((m = line.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/))) photo = m[2];
      else if (LINKS_ONLY.test(line))
        btns += line.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, t, u) { if (/scholar/i.test(t) && !/XXXX/.test(u)) SCHOLAR = u; return '<a class="btn out" href="' + esc(u) + '">' + esc(t) + '</a>'; });
      else subs.push(inline(line));
    });
    return (photo ? '<canvas id="photo" role="img" aria-label="Photo of ' + esc(NAME) + '" data-src="' + esc(photo) + '"></canvas>' : '') +
      '<div><h1>' + esc(NAME) + '<svg class="cur" aria-hidden="true" viewBox="0 0 9 9" shape-rendering="crispEdges"><path fill="currentColor" d="M4 0h1v2H4zM4 7h1v2H4zM0 4h2v1H0zM7 4h2v1H7zM3 2h3v1H3zM2 3h5v3H2zM3 6h3v1H3z"/></svg></h1>' +
      (subs.length ? '<p class="sub">' + subs.join('<br>') + '</p>' : '') +
      '<div class="btns">' + btns + '</div></div>';
  }

  /* ---------- HOME ---------- */
  function renderHome(doc) {
    $('head').innerHTML = header(doc.head);
    if (NAME) document.title = NAME;
    var html = '', tabs = '';
    doc.sections.forEach(function (s) {
      tabs += '<a class="tab" href="#' + s.id + '" data-id="' + s.id + '">' + esc(s.title) + '</a>';
      if (s.id === 'news') {
        var items = newsItems(s.body), hl = items.filter(function (i) { return i.hl; });
        html += '<h2 id="news">' + esc(s.title) + '</h2>';
        hl.forEach(function (d, k) { html += '<div class="dlg-slot" data-k="' + k + '"></div>'; });
        if (items.length) html += '<p><a class="pxbtn" href="archive.html">▸ NEWS ARCHIVE (' + items.length + ')</a></p>';
        window.__hl = hl;
      } else if (s.id === 'experience') {
        html += '<h2 id="' + s.id + '">' + inline(s.title) + '</h2>' + questLog(s.body);
      } else if (s.id === 'honors') {
        html += '<h2 id="' + s.id + '">' + inline(s.title) + '</h2>' + achievements(s.body);
      } else if (s.id === 'publications') {
        html += '<h2 id="' + s.id + '">' + inline(s.title) + '</h2>' + scoreboard(s.body);
      } else {
        html += '<h2 id="' + s.id + '">' + inline(s.title) + '</h2>' + blocks(s.body);
      }
    });
    $('tabs').innerHTML = tabs;
    $('content').innerHTML = html;
    stars(); dialogues(window.__hl || []); spy(); armBoard(); dither();
    if (location.hash) { var el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
  }

  /* ---------- publications: arcade board + item frames + live citations ---------- */
  var SCHOLAR = '';
  function pubType(t) {
    if (/\(dataset\)|zenodo|figshare|dryad/i.test(t)) return 'DATASET';
    if (/biorxiv|arxiv|medrxiv|chemrxiv|preprint/i.test(t)) return 'PREPRINT';
    if (/proc\.|proceedings|conference|workshop|symposium|icml|neurips|iclr/i.test(t)) return 'CONFERENCE';
    if (/thesis/i.test(t)) return 'THESIS';
    return 'JOURNAL';
  }
  function scoreboard(body) {
    var items = [], extra = [];
    body.split('\n').forEach(function (line) {
      var m = line.match(/^\s*\d+\.\s+(.*)$/);
      if (m) items.push(m[1]);
      else if (items.length && /^\s{2,}\S/.test(line)) items[items.length - 1] += ' ' + line.trim();
      else if (line.trim()) extra.push(line);
    });
    if (!items.length) return blocks(body);
    var firsts = items.filter(function (t) { return /^\s*\*\*/.test(t); }).length;
    var years = items.map(function (t) { var m = t.match(/\b(19|20)\d{2}\b/g); return m ? +m[m.length - 1] : 9999; });
    var since = Math.min.apply(null, years); if (since === 9999) since = '----';
    var rows = items.map(function (t, i) {
      var tags = '', doi = '', type;
      t = t.replace(/\[`([^`\]]+)`\]\(([^)\s]+)\)/g, function (_, l, u) {
        var d = u.match(/10\.\d{4,9}\/[^\s?#]+/); if (d && !doi && !/^(data|code|slides|poster)$/i.test(l)) doi = d[0];
        tags += '<a class="tag out" href="' + esc(u) + '">' + esc(l) + '</a>'; return '';
      });
      type = pubType(t);
      var bold = []; t = t.replace(/\*\*([^*]+)\*\*/g, function (_, x) { bold.push(x); return '\u0000' + (bold.length - 1) + '\u0000'; });
      var title = '', before = t, after = '';
      var tm = t.match(/\*([^*]+)\*/);
      if (tm) { title = tm[1]; before = t.slice(0, tm.index); after = t.slice(tm.index + tm[0].length); }
      var yr = (t.match(/\b(19|20)\d{2}\b(?!.*\b(19|20)\d{2}\b)/) || [''])[0];
      function back(x) { return inline(x.replace(/\u0000(\d+)\u0000/g, function (_, k) { return '**' + bold[+k] + '**'; })); }
      after = after.replace(/\(dataset\)\.?/i, '').replace(new RegExp(',?\\s*' + yr + '\\.?\\s*$'), '');
      var authors = back(before).trim().replace(/[,;]\s*$/, ''), venue = back(after).trim().replace(/^[.,;]\s*/, '').replace(/[.,;]\s*$/, '');
      var meta = authors + (venue ? '<div class="venue">' + venue + '</div>' : '');
      return '<div class="item' + (i ? '' : ' newest') + '"><div class="ib">' +
        '<div class="lab">' + type + (yr ? ' · ' + yr : '') + '</div>' +
        '<div class="body">' + (title ? '<div class="ti">' + esc(title.replace(/\.$/, '')) + '</div>' : '') +
        '<div class="meta">' + meta + '</div>' + (tags ? '<div class="tags">' + tags + '</div>' : '') + '</div>' +
        '</div></div>';
    }).join('');
    return '<div class="board" id="board">' +
      '<div class="bar"><span><i>PAPERS</i> <b>' + String(items.length).padStart(2, '0') + '</b></span>' +
      '<span><i>FIRST AUTHOR</i> <b>' + String(firsts).padStart(2, '0') + '</b></span><span class="hs"><i>SINCE</i> <b>' + since + '</b></span></div>' +
      rows + '<a class="cont" id="cont" href="#" hidden><span>CONTINUE?</span> <b>▸ FULL LIST ON SCHOLAR</b></a></div>' +
      blocks(extra.join('\n'));
  }
  function pad(n) { return String(Math.min(9999, Math.max(0, n | 0))).padStart(4, '0'); }


  function armBoard() {
    if (SCHOLAR && $('cont')) { $('cont').href = SCHOLAR; $('cont').hidden = false; }
  }


  /* ---------- Experience: quest log with XP bars ---------- */
  var MONTHS = { jan:0, feb:1, mar:2, apr:3, may:4, jun:5, jul:6, aug:7, sep:8, oct:9, nov:10, dec:11 };
  function listItems(body) {
    var out = [];
    body.split('\n').forEach(function (line) {
      var m = line.match(/^\s*[-*]\s+(.*)$/);
      if (m) out.push(m[1]); else if (out.length && /^\s{2,}\S/.test(line)) out[out.length - 1] += ' ' + line.trim();
    });
    return out;
  }
  function splitEntry(t) {
    var m = t.match(/^\*\*([^*]+)\*\*\s*[·\-–:]?\s*(.*)$/), date = m ? m[1].trim() : '', rest = m ? m[2] : t;
    var chip = ''; rest = rest.replace(/\{([^}]+)\}/, function (_, c) { chip = c.trim(); return ''; }).trim();
    var bar = rest.indexOf(' | '), main = bar < 0 ? rest : rest.slice(0, bar), sub = bar < 0 ? '' : rest.slice(bar + 3);
    return { date: date, main: main.trim(), sub: sub.trim(), chip: chip, raw: t };
  }
  function parseDates(d) {
    var parts = d.split(/\s*[–-]\s*/), yrs = d.match(/(19|20)\d{2}/g) || [];
    function pt(s, isEnd, fallbackYear) {
      if (!s) return null;
      if (/now|present/i.test(s)) return 'now';
      var mm = s.match(/[A-Za-z]{3}/), y = (s.match(/(19|20)\d{2}/) || [])[0] || fallbackYear;
      if (!y) return null;
      var mo = mm && MONTHS[mm[0].toLowerCase()] !== undefined ? MONTHS[mm[0].toLowerCase()] : (isEnd ? 11 : 0);
      return new Date(+y, mo + (isEnd ? 1 : 0), 1);
    }
    var endY = yrs[yrs.length - 1];
    return { start: pt(parts[0], false, endY), end: parts.length > 1 ? pt(parts[1], true, endY) : pt(parts[0], true, endY) };
  }
  function questLog(body) {
    var items = listItems(body); if (!items.length) return blocks(body);
    var now = new Date();
    return '<div class="quests">' + items.map(function (t) {
      var e = splitEntry(t), dt = parseDates(e.date), chips = '', xp = '';
      if (e.chip) chips += '<span class="chip soon">' + esc(e.chip.toUpperCase()) + '</span>';
      else if (dt.end === 'now' || (dt.start && dt.end && dt.start <= now && dt.end > now)) {
        chips += '<span class="chip act">ACTIVE</span>';
        if (dt.end !== 'now') {
          var pct = Math.max(0, Math.min(1, (now - dt.start) / (dt.end - dt.start))), cells = '';
          for (var k = 0; k < 12; k++) cells += '<i' + (k < Math.round(pct * 12) ? ' class="f"' : '') + '></i>';
          xp = '<div class="xp"><div class="xpbar" role="img" aria-label="' + Math.round(pct * 100) + '% complete">' + cells + '</div><span class="xpl">XP ' + Math.round(pct * 100) + '%</span></div>';
        }
      } else if (dt.start && dt.start > now) chips += '<span class="chip soon">UPCOMING</span>';
      else chips += '<span class="chip done">COMPLETE</span>';
      if (/promoted/i.test(e.raw)) chips += ' <span class="chip lv">LEVEL UP</span>';
      return '<div class="quest"><div class="qtop"><span class="chips">' + chips + '</span><span class="qdate">' + esc(e.date) + '</span></div>' +
        '<div class="qrole">' + inline(e.main) + '</div>' + (e.sub ? '<div class="qorg">' + inline(e.sub) + '</div>' : '') + xp + '</div>';
    }).join('') + '</div>';
  }

  /* ---------- Honors: achievements with pixel icons ---------- */
  var ICONS = {
    trophy: '<svg viewBox="0 0 9 9" shape-rendering="crispEdges" aria-hidden="true"><path fill="var(--cherry)" d="M1 1h7v1H1zM0 1h1v3H0zM8 1h1v3H8zM1 4h1v1H1zM7 4h1v1H7zM2 1h5v4H2zM3 5h3v1H3zM4 6h1v1H4zM2 7h5v1H2z"/></svg>',
    medal: '<svg viewBox="0 0 9 9" shape-rendering="crispEdges" aria-hidden="true"><path fill="var(--deep)" d="M2 0h2v3H2zM5 0h2v3H5z"/><path fill="var(--cherry)" d="M3 3h3v1H3zM2 4h5v3H2zM3 7h3v1H3z"/></svg>',
    star: '<svg viewBox="0 0 9 9" shape-rendering="crispEdges" aria-hidden="true"><path fill="var(--deep)" d="M4 0h1v2H4zM4 7h1v2H4zM0 4h2v1H0zM7 4h2v1H7zM3 2h3v1H3zM2 3h5v3H2zM3 6h3v1H3z"/></svg>'
  };
  function achievements(body) {
    var items = listItems(body); if (!items.length) return blocks(body);
    return '<div class="achs">' + items.map(function (t) {
      var e = splitEntry(t), txt = plain(e.main);
      var kind = /first place|winner|won|champion/i.test(txt) ? 'trophy' : /list|workshop/i.test(txt) ? 'star' : /scholarship|fellowship|grant|award/i.test(txt) ? 'medal' : 'star';
      var details = [e.sub ? inline(e.sub) : '', esc(e.date)].filter(Boolean).join(' · ');
      return '<div class="ach"><span class="ico">' + ICONS[kind] + '</span><div><div class="atitle">' + inline(e.main) + '</div>' +
        (details ? '<div class="adet">' + details + '</div>' : '') + '</div></div>';
    }).join('') + '</div>';
  }

  /* ---------- ARCHIVE ---------- */
  var MON = { jan:1, feb:2, mar:3, apr:4, may:5, jun:6, jul:7, aug:8, sep:9, oct:10, nov:11, dec:12 };
  function renderArchive(doc) {
    header(doc.head);
    document.title = 'News archive · ' + (NAME || '');
    var news = doc.sections.filter(function (s) { return s.id === 'news'; })[0];
    var items = news ? newsItems(news.body) : [];
    items.forEach(function (it, i) {
      var y = (it.date.match(/(\d{4})(?!.*\d{4})/) || [])[1] || '';
      var m = (it.date.match(/[A-Za-z]{3}/) || [''])[0].toLowerCase();
      it.y = y; it.m = MON[m] || 0; it.i = i;
      it.mon = MON[m] ? it.date.match(/[A-Za-z]{3}/)[0] : (it.date.replace(y, '').trim() || '');
    });
    items.sort(function (a, b) { return (b.y - a.y) || (b.m - a.m) || (a.i - b.i); });
    var html = '<p><a class="back" href="./">◂ BACK TO HOME</a></p><h2 id="archive">News archive</h2>', cur = null;
    items.forEach(function (it) {
      if (it.y !== cur) { if (cur !== null) html += '</div>'; cur = it.y; html += '<div class="yr">' + esc(it.y || 'Earlier') + '</div><div class="tl">'; }
      var body = it.hl
        ? esc(it.pages.join(' ')) + (it.links.length ? ' ' + it.links.map(function (l) { return '<a class="tag out" href="' + esc(l[1]) + '">' + esc(l[0].toLowerCase()) + '</a>'; }).join(' ') : '')
        : it.html;
      html += '<div class="ev' + (it.hl ? ' hl' : '') + '">' + (it.mon ? '<span class="d">' + esc(it.mon.toUpperCase()) + '</span>' : '') + body + '</div>';
    });
    if (cur !== null) html += '</div>';
    $('content').innerHTML = html;
    $('tabs').innerHTML = '<a class="tab" href="./">◂ Home</a><a class="tab on" href="#archive" aria-current="page">News archive</a>';
  }

  /* ---------- RPG dialogue boxes: play by themselves, tap to skip ---------- */
  function dialogues(list) {
    var who = NAME.toUpperCase();
    document.querySelectorAll('.dlg-slot').forEach(function (slot) {
      var d = list[+slot.dataset.k], first = slot.dataset.k === '0', n = d.pages.length, many = n > 1 || d.links.length;
      var wrap = document.createElement('div'); wrap.className = 'dlg-wrap';
      wrap.innerHTML = '<span class="name" aria-hidden="true">' + esc(who) + '</span>' +
        '<div class="dlg"' + (many ? ' tabindex="0" role="button" aria-label="' + esc((d.date ? d.date + ': ' : '') + d.pages.join(' ')) + '"' : '') + '>' +
        '<div class="dlg-in"><span class="dd">' + esc(d.date.toUpperCase()) + (first ? '<span class="new">NEW</span>' : '') + '</span>' +
        '<span class="tx"></span>' + (many ? '<span class="arr" aria-hidden="true">MORE ▼</span>' : '') +
        (n > 1 ? '<span class="dots" aria-hidden="true">' + d.pages.map(function () { return '<i></i>'; }).join('') + '</span>' : '') + '</div></div>';
      slot.replaceWith(wrap);
      var box = wrap.querySelector('.dlg'), tx = wrap.querySelector('.tx'), arr = wrap.querySelector('.arr');
      var dots = [].slice.call(wrap.querySelectorAll('.dots i'));
      if (still) { tx.textContent = d.pages.join(' '); if (d.links.length) menu(); if (arr) arr.style.display = 'none'; return; }
      var i = 0, timer = null, hold = null, typing = false, paused = false, visible = false;
      tx.textContent = d.pages[0]; mark();
      function mark() { dots.forEach(function (el, k) { el.classList.toggle('on', k === i); }); }
      function closeMenu() { var o = wrap.querySelector('.choice'); if (o) o.remove(); }
      function menu() {
        if (!d.links.length || wrap.querySelector('.choice')) return;
        var m = document.createElement('div'); m.className = 'choice';
        m.innerHTML = '<div class="ci">' + d.links.map(function (l) { return '<a href="' + esc(l[1]) + '">' + esc(l[0].toUpperCase()) + '</a>'; }).join('') + '</div>';
        m.addEventListener('click', function (e) { e.stopPropagation(); });
        m.addEventListener('mouseenter', function () { paused = true; clearTimeout(hold); });
        m.addEventListener('mouseleave', function () { paused = false; schedule(); });
        m.addEventListener('focusin', function () { paused = true; clearTimeout(hold); });
        wrap.appendChild(m);
      }
      function schedule() {
        clearTimeout(hold);
        if (paused || !visible || n < 2 || i === n - 1) return;
        var wait = (i === n - 1 && d.links.length) ? 6000 : 2800;
        hold = setTimeout(function () { go((i + 1) % n); }, wait);
      }
      function done() { clearInterval(timer); typing = false; tx.textContent = d.pages[i]; if (i === n - 1) menu(); schedule(); }
      function go(k) {
        clearInterval(timer); clearTimeout(hold); closeMenu();
        i = k; mark();
        var s = d.pages[i], c = 0; tx.textContent = ''; typing = true;
        timer = setInterval(function () { tx.textContent = s.slice(0, ++c); if (c >= s.length) done(); }, 26);
      }
      function next() {
        if (typing) return done();
        if (n === 1) { if (wrap.querySelector('.choice')) closeMenu(); else menu(); return; }
        go((i + 1) % n);
      }
      box.addEventListener('click', next);
      box.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); next(); } });
      box.addEventListener('mouseenter', function () { paused = true; clearTimeout(hold); });
      box.addEventListener('mouseleave', function () { paused = false; schedule(); });
      if (!many) return;
      if (n === 1) {
        var shown = false;
        function once() { if (!shown) { shown = true; setTimeout(menu, 2200); } }
        if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { if (e[0].isIntersecting) once(); }, { threshold: 0.6 }).observe(wrap); else once();
        return;
      }
      var started = false;
      function onView(v) { visible = v; if (v && !started) { started = true; hold = setTimeout(function () { go(1); }, 2200); } else if (v) schedule(); else clearTimeout(hold); }
      if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { onView(e[0].isIntersecting); }, { threshold: 0.6 }).observe(wrap);
      else onView(true);
    });
  }

  /* ---------- tabs follow scroll ---------- */
  function spy() {
    var tabs = [].slice.call(document.querySelectorAll('#tabs .tab')), heads = tabs.map(function (t) { return document.getElementById(t.dataset.id); });
    var strip = $('tabs'), current = null;
    function set(id) {
      if (id === current) return; current = id;
      tabs.forEach(function (t) {
        var on = t.dataset.id === id; t.classList.toggle('on', on);
        if (on) { t.setAttribute('aria-current', 'location');
          var l = t.offsetLeft - strip.offsetLeft, r = l + t.offsetWidth;
          if (l < strip.scrollLeft) strip.scrollLeft = l - 8; else if (r > strip.scrollLeft + strip.clientWidth) strip.scrollLeft = r - strip.clientWidth + 8;
        } else t.removeAttribute('aria-current');
      });
    }
    var lockUntil = 0;
    function check() {
      if (Date.now() < lockUntil) return;
      var id = tabs.length ? tabs[0].dataset.id : null, line = Math.max(90, innerHeight * 0.5);
      heads.forEach(function (h) { if (h && h.getBoundingClientRect().top <= line) id = h.id; });
      set(id);
    }
    var raf = 0; addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(function () { raf = 0; check(); }); }, { passive: true });
    tabs.forEach(function (t) { t.addEventListener('click', function () { lockUntil = Date.now() + 900; set(t.dataset.id); }); });
    check();
  }

  /* ---------- pixel stars above News ---------- */
  function stars() {
    var h = $('news'); if (!h) return;
    var sky = document.createElement('div'); sky.className = 'sky'; sky.setAttribute('aria-hidden', 'true');
    var seed = 7; function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    var html = '';
    for (var k = 0; k < 16; k++) {
      var cls = 'st' + (k % 3 === 0 ? ' big' : '') + (k === 6 ? ' big red' : '');
      html += '<i class="' + cls + '" style="left:' + (4 + rnd() * 92).toFixed(1) + '%;top:' + Math.round(4 + rnd() * 18) +
              'px;animation-delay:' + (rnd() * 1.6).toFixed(2) + 's,' + (-rnd() * 7).toFixed(2) + 's"></i>';
    }
    sky.innerHTML = html;
    h.before(sky);
  }

  /* ---------- photo: 1-bit dither ---------- */
  function dither() {
    var pc = $('photo'); if (!pc) return;
    var img = new Image();
    img.onload = function () {
      var w = 120, h = Math.round(img.height * w / img.width);
      pc.width = w; pc.height = h;
      var ctx = pc.getContext('2d'); ctx.drawImage(img, 0, 0, w, h);
      var d = ctx.getImageData(0, 0, w, h), px = d.data, g = new Float32Array(w * h), i;
      for (i = 0; i < w * h; i++) g[i] = .299 * px[i*4] + .587 * px[i*4+1] + .114 * px[i*4+2];
      for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
        var k = y * w + x, o = g[k], n = o < 128 ? 0 : 255, e = o - n; g[k] = n;
        if (x + 1 < w) g[k+1] += e * 7/16;
        if (y + 1 < h) { if (x) g[k+w-1] += e * 3/16; g[k+w] += e * 5/16; if (x + 1 < w) g[k+w+1] += e / 16; }
      }
      for (i = 0; i < w * h; i++) { px[i*4] = px[i*4+1] = px[i*4+2] = g[i]; px[i*4+3] = 255; }
      ctx.putImageData(d, 0, 0);
    };
    img.src = pc.dataset.src;
  }

  /* ---------- load ---------- */
  fetch('content.md', { cache: 'no-cache' }).then(function (r) {
    if (!r.ok) throw 0;
    var lm = r.headers.get('last-modified');
    if (lm) $('updated').textContent = 'Last updated ' + new Date(lm).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    return r.text();
  }).then(function (md) { var doc = parse(md); (PAGE === 'archive' ? renderArchive : renderHome)(doc); })
    .catch(function (e) { $('content').innerHTML = '<p class="err">Couldn\'t load <a href="content.md">content.md</a>.</p>'; if (window.console) console.error(e); });


  /* ---------- 8-bit light/dark switch ---------- */
  (function () {
    var b = $('theme'); if (!b) return;
    var root = document.documentElement, mq = matchMedia('(prefers-color-scheme: dark)');
    var SUN = '<svg viewBox="0 0 7 7" shape-rendering="crispEdges" aria-hidden="true"><path fill="#E0182D" d="M3 0h1v1H3zM3 6h1v1H3zM0 3h1v1H0zM6 3h1v1H6zM1 1h1v1H1zM5 1h1v1H5zM1 5h1v1H1zM5 5h1v1H5zM2 2h3v3H2z"/></svg>';
    var MOON = '<svg viewBox="0 0 7 7" shape-rendering="crispEdges" aria-hidden="true"><path fill="#6E92FF" d="M2 0h3v1H2zM1 1h2v1H1zM0 2h2v3H0zM1 5h2v1H1zM2 6h3v1H2zM3 5h3v1H3z"/></svg>';
    b.querySelector('.sun').innerHTML = SUN; b.querySelector('.moon').innerHTML = MOON;
    var knob = b.querySelector('.knob');
    function current() { return root.getAttribute('data-theme') || (mq.matches ? 'dark' : 'light'); }
    function paint() { var d = current() === 'dark'; knob.innerHTML = d ? MOON : SUN; b.setAttribute('aria-checked', d); b.title = d ? 'Switch to light' : 'Switch to dark'; }
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var next = current() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (err) {}
      paint();
    });
    if (mq.addEventListener) mq.addEventListener('change', paint);
    paint();
  })();

  /* ---------- chrome ---------- */
  var cv = $('canvas');
  cv.addEventListener('mousemove', function (e) {
    var r = cv.getBoundingClientRect();
    $('xy').textContent = Math.round(e.clientX - r.left) + ', ' + Math.round(e.clientY - r.top) + 'px';
  });
  var dlg = $('dialog');
  function egg() { dlg.classList.add('show'); dlg.querySelector('.body .btn').focus(); }
  $('close').onclick = egg;
  dlg.querySelectorAll('[data-close]').forEach(function (b) { b.onclick = function () { dlg.classList.remove('show'); }; });
  var seq = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'], pos = 0;
  addEventListener('keydown', function (e) {
    if (e.key === 'Escape') dlg.classList.remove('show');
    pos = (e.key === seq[pos]) ? pos + 1 : (e.key === seq[0] ? 1 : 0);
    if (pos === seq.length) { pos = 0; egg(); }
  });
})();
