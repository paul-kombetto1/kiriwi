/* Kiziwa — interactions et animations du site */
(function () {
  'use strict';
  var root = document.documentElement;
  var SHOT = (/[?&]shot/.test(location.search) || /Headless/.test(navigator.userAgent)) && !/[?&]anim/.test(location.search);
  if (SHOT) root.classList.add('shot');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var ARROW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  var hasIO = 'IntersectionObserver' in window;
  var EN = root.lang === 'en';
  var t = function (fr, en) { return EN ? en : fr; };

  /* ---------- Barre de progression et en-tête ---------- */
  var bar = $('.progress'), nav = $('.nav');
  var onScroll = function () {
    var h = root.scrollHeight - innerHeight;
    if (bar) bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')';
    if (nav) nav.classList.toggle('scrolled', scrollY > 10);
  };
  onScroll(); addEventListener('scroll', onScroll, { passive: true });
  if (nav) {
    var burger = $('.burger');
    burger && burger.addEventListener('click', function () {
      var o = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', o ? 'true' : 'false');
    });
    $$('.menu a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); burger && burger.setAttribute('aria-expanded', 'false'); }); });
  }

  /* ---------- Titres qui montent mot par mot ---------- */
  $$('.split').forEach(function (el) {
    var k = 0;
    var walk = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = 'w';
            var i = document.createElement('span'); i.style.setProperty('--wi', k++); i.textContent = part;
            w.appendChild(i); frag.appendChild(w);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    walk(el);
  });

  /* ---------- Apparitions au défilement ---------- */
  var io = hasIO ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }) : null;
  var watch = function (c) { $$('.rv,.split', c).forEach(function (el) { io && !SHOT ? io.observe(el) : el.classList.add('in'); }); };
  watch(document);

  /* ---------- Compteurs ---------- */
  var countUp = function (el) {
    var to = parseFloat(el.getAttribute('data-count')); if (isNaN(to)) return;
    if (reduce || SHOT) { el.textContent = to; return; }
    var t0 = null, d = 1600;
    var step = function (ts) {
      if (!t0) t0 = ts; var p = Math.min(1, (ts - t0) / d), e = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(to * e); if (p < 1) requestAnimationFrame(step);
    };
    el.textContent = '0'; requestAnimationFrame(step);
  };
  var cio = hasIO ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { countUp(e.target); cio.unobserve(e.target); } });
  }, { threshold: 0.6 }) : null;
  $$('[data-count]').forEach(function (el) { cio ? cio.observe(el) : countUp(el); });

  /* ---------- Lumière qui suit la souris sur les cartes ---------- */
  document.addEventListener('pointermove', function (e) {
    var c = e.target.closest && e.target.closest('.spot'); if (!c) return;
    var r = c.getBoundingClientRect();
    c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });

  /* ---------- Pipelines animés ---------- */
  var pipeHTML = function (chain) {
    var n = chain.length;
    return '<div class="pipe" style="--n:' + n + '"><div class="track"><span class="pk"></span></div>' + chain.map(function (s, i) {
      var ai = s.charAt(0) === '*';
      return '<div class="st' + (ai ? ' ai' : '') + '" style="--i:' + i + '"><span class="nd">' + (i + 1) + '</span><span class="lb">' + esc(ai ? s.slice(1) : s) + '</span></div>';
    }).join('') + '</div>';
  };
  var pio = hasIO ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.target.classList.toggle('run', e.isIntersecting && !reduce); });
  }, { threshold: 0.25 }) : null;
  var arm = function (c) { $$('.pipe', c).forEach(function (p) { if (SHOT) return; pio ? pio.observe(p) : p.classList.add('run'); }); };
  $$('[data-chain]').forEach(function (b) { b.innerHTML = pipeHTML(b.getAttribute('data-chain').split('|')); });
  arm(document);

  /* ---------- Héros : les flux qui se rejoignent dans le lac ---------- */
  var lake = $('#lake');
  if (lake) {
    var NS = 'http://www.w3.org/2000/svg', W = 640, H = 600, CX = 320, CY = 300;
    var sm = lake.clientWidth < 520, SW = sm ? 168 : 132, OX = sm ? 442 : 486, CH = sm ? 50 : 38, FS = sm ? 18 : 13, TX = sm ? 38 : 32;
    var src = t(['E-mails', 'Formulaires', 'WhatsApp', 'Candidatures', 'Factures', 'Devis'], ['Emails', 'Forms', 'WhatsApp', 'Applications', 'Invoices', 'Quotes']);
    var out = t(['Prospect qualifié', 'CRM à jour', 'Réponse < 1 min'], ['Qualified lead', 'CRM up to date', 'Reply < 1 min']);
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('aria-hidden', 'true');
    var sy = function (i) { return 60 + i * 96; }, oy = function (i) { return 170 + i * 130; };
    var inP = [], outP = [], html = '';
    src.forEach(function (s, i) {
      var y = sy(i), d = 'M' + SW + ' ' + y + ' C ' + (SW + 70) + ' ' + y + ', 200 ' + CY + ', ' + (CX - 92) + ' ' + CY;
      html += '<path class="stream" d="' + d + '"/><path class="flowin" d="' + d + '" style="animation-delay:-' + (i * .23) + 's"/>';
      inP.push(d);
    });
    out.forEach(function (s, i) {
      var y = oy(i), d = 'M' + (CX + 92) + ' ' + CY + ' C ' + (OX - 40) + ' ' + CY + ', ' + (OX - 46) + ' ' + y + ', ' + OX + ' ' + y;
      html += '<path class="stream" d="' + d + '"/><path class="flowout" d="' + d + '"/>';
      outP.push(d);
    });
    var chip = function (x, y, w, label, cls, id) {
      return '<g class="chip ' + cls + '" id="' + id + '"><rect x="' + x + '" y="' + (y - CH / 2) + '" width="' + w + '" height="' + CH + '" rx="' + CH / 2 + '"/>' +
        '<circle cx="' + (x + CH / 2) + '" cy="' + y + '" r="4" fill="' + (cls === 'res' ? '#00D9E8' : '#165DFF') + '"/>' +
        '<text x="' + (x + TX) + '" y="' + (y + FS * .36) + '" style="font-size:' + FS + 'px">' + esc(label) + '</text></g>';
    };
    src.forEach(function (s, i) { html += chip(0, sy(i), SW, s, 'src', 'ls' + i); });
    out.forEach(function (s, i) { html += chip(OX, oy(i), 640 - OX, s, 'res', 'lo' + i); });
    html += '<g id="lpk"></g>';
    svg.innerHTML = html;
    lake.insertBefore(svg, lake.firstChild);
    var gp = svg.querySelector('#lpk');
    var paths = $$('.stream', svg);
    var inEl = paths.slice(0, 6), outEl = paths.slice(6);
    var flash = function (id) { var c = svg.querySelector('#' + id); if (!c) return; c.classList.add('hit'); setTimeout(function () { c.classList.remove('hit'); }, 700); };
    var packets = [];
    var spawn = function (isOut, k) {
      var c = document.createElementNS(NS, 'circle');
      c.setAttribute('r', isOut ? 5 : 4.5); c.setAttribute('fill', isOut ? '#00D9E8' : (Math.random() < .2 ? '#FFB366' : '#fff'));
      gp.appendChild(c);
      var p = isOut ? outEl[k] : inEl[k];
      packets.push({ el: c, p: p, L: p.getTotalLength(), t: 0, sp: isOut ? .016 : .011, out: isOut, k: k });
      flash(isOut ? null : 'ls' + k);
    };
    if (!reduce && !SHOT) {
      var run = true, last = 0, acc = 0;
      var tick = function (ts) {
        if (!run) return;
        var dt = last ? Math.min(ts - last, 60) : 16; last = ts; acc += dt;
        if (acc > 520) { acc = 0; spawn(false, Math.floor(Math.random() * 6)); }
        for (var i = packets.length - 1; i >= 0; i--) {
          var d = packets[i]; d.t += d.sp * dt / 16;
          if (d.t >= 1) {
            gp.removeChild(d.el); packets.splice(i, 1);
            if (d.out) flash('lo' + d.k); else if (Math.random() < .6) spawn(true, Math.floor(Math.random() * 3));
            continue;
          }
          var e = d.t < .5 ? 2 * d.t * d.t : 1 - Math.pow(-2 * d.t + 2, 2) / 2;
          var pt = d.p.getPointAtLength(e * d.L);
          d.el.setAttribute('cx', pt.x.toFixed(1)); d.el.setAttribute('cy', pt.y.toFixed(1));
          d.el.setAttribute('opacity', d.t > .9 ? ((1 - d.t) * 10).toFixed(2) : 1);
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      if (hasIO) new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting && !run) { run = true; last = 0; requestAnimationFrame(tick); } else if (!e.isIntersecting) run = false; });
      }).observe(lake);
    }
  }

  /* ---------- Texte qui part et revient (héros) ---------- */
  var tk = $('#ticker');
  if (tk && !reduce && !SHOT) {
    var msgs = t(['Un prospect reçoit sa réponse en 18 secondes', 'Douze candidatures triées et résumées dans Slack', 'Une facture lue, vérifiée et classée', 'Rendez-vous confirmé, agenda à jour', 'Certificats envoyés aux participants de la session', 'Les relances du jour sont prêtes à valider', 'Un agent répond depuis vos documents, sur vos serveurs'], ['A lead gets a reply in 18 seconds', 'Twelve applications sorted and summarised in Slack', 'An invoice read, checked and filed', 'Meeting confirmed, calendar updated', 'Certificates sent to every participant', 'Today’s follow-ups are ready to approve', 'An agent answers from your documents, on your servers']);
    var mi = 0;
    setInterval(function () {
      var cur = tk.querySelector('span:not(.out)'); mi = (mi + 1) % msgs.length;
      var nx = document.createElement('span'); nx.className = 'wait'; nx.textContent = msgs[mi]; tk.appendChild(nx);
      nx.getBoundingClientRect(); nx.className = '';
      if (cur) { cur.className = 'out'; setTimeout(function () { cur.remove(); }, 800); }
    }, 3200);
  }

  /* ---------- Démonstration LeadFlow ---------- */
  var demo = $('#leadDemo');
  if (demo) {
    var steps = $$('.step', demo), clock = $('.clock span', demo), total = $('#demoTotal'), dbar = $('.bar i', demo);
    var base = 22 * 3600 + 14 * 60;
    var fmt = function (s) { var h = Math.floor(s / 3600) % 24, m = Math.floor(s / 60) % 60, x = s % 60; return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m + ':' + (x < 10 ? '0' : '') + x; };
    var timers = [];
    var play = function () {
      timers.forEach(clearTimeout); timers = [];
      steps.forEach(function (s) { s.classList.remove('on', 'now'); });
      clock.textContent = fmt(base); total.textContent = '—'; dbar.style.transform = 'scaleX(0)';
      steps.forEach(function (s, i) {
        timers.push(setTimeout(function () {
          steps.forEach(function (x) { x.classList.remove('now'); });
          s.classList.add('on', 'now');
          var t = parseInt(s.getAttribute('data-s'), 10);
          clock.textContent = s.getAttribute('data-clock') || fmt(base + t);
          dbar.style.transform = 'scaleX(' + ((i + 1) / steps.length) + ')';
          if (i === 3) total.textContent = t + ' s';
        }, reduce || SHOT ? 0 : 700 + i * 1250));
      });
      if (!reduce && !SHOT) timers.push(setTimeout(play, 700 + steps.length * 1250 + 5000));
    };
    $('.replay', demo).addEventListener('click', play);
    if (hasIO && !SHOT) {
      var once = false;
      new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && !once) { once = true; play(); } }); }, { threshold: 0.35 }).observe(demo);
    } else play();
  }

  /* ---------- Données des systèmes construits ---------- */
  var P = (window.KZ_PROJECTS || []).slice().sort(function (a, b) { return a.featured - b.featured; });
  var ST = window.KZ_STATUS || {}, CT = window.KZ_CATS || {};
  var byId = function (id) { return P.filter(function (x) { return x.id === id; })[0]; };
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var numOf = function (p) { return pad(P.indexOf(p) + 1); };
  var badgesHTML = function (p) {
    return '<div class="badges">' + p.status.map(function (s) { return '<span class="badge ' + s + '">' + (s === 'prime' && p.award ? esc(p.award) : ST[s]) + '</span>'; }).join('') + '</div>';
  };
  var metricHTML = function (p) {
    return p.metric ? '<div class="metric"><b>' + esc(p.metric.v) + '</b><span>' + esc(p.metric.l) + ' · <em>' + esc(p.metric.kind) + '</em></span></div>' : '<span></span>';
  };
  var MORE = '<span class="more">' + t('Voir le cas', 'See the case') + ' ' + ARROW + '</span>';
  var projAttrs = function (p, cls) {
    return '<article class="' + cls + ' proj spot rv" data-id="' + p.id + '" tabindex="0" role="button" aria-haspopup="dialog" aria-label="' + esc(p.name) + t(', voir le cas', ', see the case') + '">';
  };
  var flowBox = function (p) {
    return '<div class="pipe-box"><div class="cap"><span>' + t('Le flux', 'The flow') + '</span><span><i>●</i> ' + t('étape IA', 'AI step') + '</span></div>' + pipeHTML(p.chain) + '</div>';
  };
  var useHTML = function (p) { return '<p class="use"><b>' + t('À quoi ça sert', 'What it does') + '</b>' + esc(p.pitch) + '</p>'; };

  /* Accueil : un chapitre par projet */
  var chapHTML = function (p) {
    return projAttrs(p, 'chap') +
      '<div class="chap-l"><div class="p-meta"><span class="p-n">' + numOf(p) + '</span><span class="sector">' + esc(p.sector) + '</span></div>' +
      '<h3 class="p-name">' + esc(p.name) + '</h3>' + useHTML(p) +
      '<div class="p-foot">' + metricHTML(p) + MORE + '</div></div>' +
      '<div class="chap-r">' + badgesHTML(p) + flowBox(p) + '</div></article>';
  };
  /* Page Systèmes : trois mises en page */
  var rowHTML = function (p) {
    return projAttrs(p, 'ch-row') + '<span class="row-dot" aria-hidden="true"></span>' +
      '<div class="row-txt"><div class="p-meta"><span class="p-n">' + numOf(p) + '</span><span class="sector">' + esc(p.sector) + '</span></div>' +
      '<h3 class="p-name">' + esc(p.name) + '</h3>' + useHTML(p) +
      '<div class="p-foot">' + metricHTML(p) + MORE + '</div></div>' +
      '<div class="row-vis">' + badgesHTML(p) + flowBox(p) +
      '<div class="chips">' + p.tools.slice(0, 4).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div></div></article>';
  };
  var posterHTML = function (p) {
    return projAttrs(p, 'poster') + '<span class="big-n" aria-hidden="true">' + numOf(p) + '</span>' +
      '<span class="sector">' + esc(p.sector) + '</span>' +
      '<h3 class="p-name">' + esc(p.name) + '</h3>' + useHTML(p) + badgesHTML(p) +
      '<div class="chain">' + p.chain.map(function (c) { var ai = c.charAt(0) === '*'; return '<span' + (ai ? ' class="ai"' : '') + '>' + esc(ai ? c.slice(1) : c) + '</span>'; }).join('<i aria-hidden="true">→</i>') + '</div>' +
      MORE + '</article>';
  };
  var showHTML = function (p) {
    return projAttrs(p, 'vitrine') + '<div class="p-meta"><span class="p-n">' + numOf(p) + '</span><span class="sector">' + esc(p.sector) + '</span></div>' +
      '<h3 class="p-name">' + esc(p.name) + '</h3>' + useHTML(p) +
      '<div class="p-foot">' + (p.metric ? metricHTML(p) : badgesHTML(p)) + MORE + '</div></article>';
  };

  /* Défilé horizontal à la souris, partagé */
  var railize = function (rail, ctl) {
    var cards = function () { return $$('.proj', rail).filter(function (c) { return c.style.display !== 'none'; }); };
    var cnt = ctl && $('.count', ctl), pr = ctl && $('.prog i', ctl);
    var step = function () { var c = cards()[0]; return c ? c.offsetWidth + 28 : 1; };
    var upd = function () {
      var max = rail.scrollWidth - rail.clientWidth, p = max > 0 ? rail.scrollLeft / max : 0;
      var w = Math.max(.12, rail.clientWidth / rail.scrollWidth);
      if (pr) { pr.style.width = (w * 100) + '%'; pr.style.transform = 'translateX(' + (p * (1 / w - 1) * 100) + '%)'; }
      var n = cards().length;
      if (cnt) cnt.textContent = pad(Math.min(n, Math.round(rail.scrollLeft / step()) + 1)) + ' / ' + pad(n);
    };
    rail.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
    if (ctl) $$('.arrows button', ctl).forEach(function (b) {
      b.addEventListener('click', function () { rail.scrollBy({ left: +b.getAttribute('data-dir') * step(), behavior: reduce ? 'auto' : 'smooth' }); });
    });
    var down = false, sx = 0, sl = 0, moved = false;
    rail.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = rail.scrollLeft; });
    addEventListener('pointermove', function (e) {
      if (!down) return; var dx = e.clientX - sx;
      if (Math.abs(dx) > 6) { moved = true; rail.classList.add('drag'); }
      if (moved) rail.scrollLeft = sl - dx;
    });
    addEventListener('pointerup', function () {
      if (!down) return; down = false;
      if (moved) { rail.classList.remove('drag'); rail.scrollTo({ left: Math.round(rail.scrollLeft / step()) * step(), behavior: 'smooth' }); setTimeout(function () { moved = false; }, 50); }
    });
    rail.addEventListener('click', function (e) { if (moved) { e.stopPropagation(); e.preventDefault(); } }, true);
    return upd;
  };

  /* Accueil : parcours horizontal épinglé au défilement */
  var jt = $('#jTrack');
  if (jt) {
    var jour = $('#construit'), feat = P.filter(function (p) { return p.featured <= 6; });
    jt.innerHTML = feat.map(chapHTML).join('') +
      '<a class="chap chap-end" href="systemes.html"><span class="ov">' + t('Et ce n’est qu’un début', 'And that’s just the start') + '</span>' +
      '<span class="end-big">+' + (P.length - feat.length) + '</span><span class="end-t">' + t('autres systèmes : support client, recrutement, formation, IA appliquée et produits sur mesure.', 'more systems: customer support, recruitment, training, applied AI and custom products.') + '</span>' +
      '<span class="btn btn-p">' + t('Explorer nos 20+ systèmes', 'Explore our 20+ systems') + ' ' + ARROW + '</span></a>';
    var jSt = $('#jSteps');
    jSt.innerHTML = feat.map(function (p, i) { return '<li><button type="button" data-j="' + i + '"><span>' + numOf(p) + '</span>' + esc(p.name) + '</button></li>'; }).join('') +
      '<li><button type="button" data-j="' + feat.length + '"><span>+' + (P.length - feat.length) + '</span>' + t('Toutes', 'All') + '</button></li>';
    watch(jour); arm(jt);
    var panels = $$('.chap', jt), sb = $$('button', jSt), fill = $('.j-rail i');
    var pin = function () { return !reduce && !SHOT && innerWidth > 900 && innerHeight > 700; };
    var range = 0, cur = -1;
    var JM = /[?&]jp=([\d.]+)/.exec(location.search), JP = JM ? +JM[1] : null;
    if (JP !== null) root.classList.add('jdbg');
    var setActive = function (i) {
      if (i === cur) return; cur = i;
      sb.forEach(function (b, k) { b.classList.toggle('on', k === i); b.classList.toggle('done', k < i); });
      panels.forEach(function (c, k) { c.classList.toggle('on', k === i); });
    };
    var layout = function () {
      jour.classList.toggle('pinned', pin());
      if (pin()) {
        jt.style.transform = '';
        var lp = panels[panels.length - 1], padR = parseFloat(getComputedStyle(jt).paddingRight) || 0;
        range = Math.max(0, lp.offsetLeft + lp.offsetWidth + padR - jt.parentNode.clientWidth);
        jour.style.height = (innerHeight + range) + 'px';
      } else { jour.style.height = ''; jt.style.transform = ''; range = 0; }
      onJ();
    };
    var onJ = function () {
      var p;
      if (pin()) {
        var top = jour.getBoundingClientRect().top;
        p = range ? Math.max(0, Math.min(1, -top / range)) : 0;
        if (JP !== null) p = JP;
        var t = p * (panels.length - 1), k = Math.min(panels.length - 2, Math.floor(t)), f = t - k;
        var xo = function (i) { return Math.min(range, panels[i].offsetLeft - panels[0].offsetLeft); };
        jt.style.transform = 'translate3d(' + (-(xo(k) + (xo(k + 1) - xo(k)) * f)) + 'px,0,0)';
      } else {
        var mx = jt.scrollWidth - jt.clientWidth; p = mx > 0 ? jt.scrollLeft / mx : 0;
      }
      if (fill) fill.style.transform = 'scaleX(' + p + ')';
      setActive(Math.round(p * (panels.length - 1)));
    };
    addEventListener('scroll', function () { if (pin()) onJ(); }, { passive: true });
    jt.addEventListener('scroll', function () { if (!pin()) onJ(); }, { passive: true });
    addEventListener('resize', layout);
    addEventListener('load', layout);
    layout();
    sb.forEach(function (b) {
      b.addEventListener('click', function () {
        var i = +b.getAttribute('data-j'), p = i / (panels.length - 1);
        if (pin()) scrollTo({ top: jour.getBoundingClientRect().top + scrollY + p * range + 2, behavior: reduce ? 'auto' : 'smooth' });
        else jt.scrollTo({ left: panels[i].offsetLeft - jt.offsetLeft - 20, behavior: reduce ? 'auto' : 'smooth' });
      });
    });
    if (!pin()) railize(jt, null);
  }

  /* Page Systèmes */
  var all = $('#workAll');
  if (all) {
    var list1 = $('#tierAuto .ch-list'), list2 = $('#tierIa .posters'), list3 = $('#tierProduit .showcase');
    list1.innerHTML = P.filter(function (p) { return p.tier === 'auto'; }).map(rowHTML).join('');
    list2.innerHTML = P.filter(function (p) { return p.tier === 'ia'; }).map(posterHTML).join('');
    list3.innerHTML = P.filter(function (p) { return p.tier === 'produit'; }).map(showHTML).join('');
    watch(all); arm(all);
    var updRail = railize(list2, $('#tierIa .rail-ctl'));
    var zig = function () { $$('.ch-row', list1).filter(function (r) { return r.style.display !== 'none'; }).forEach(function (r, i) { r.classList.toggle('flip', i % 2 === 1); }); };
    zig();
    // La colonne vertébrale se remplit au défilement
    var spine = $('.spine i', all), chs = $('.chapters', all);
    var onSpine = function () {
      var r = chs.getBoundingClientRect(), p = SHOT ? 1 : Math.max(0, Math.min(1, (innerHeight * .6 - r.top) / r.height));
      spine.style.transform = 'scaleY(' + p + ')';
      $$('.ch-row', list1).forEach(function (row) { var t = row.getBoundingClientRect().top; row.classList.toggle('lit', SHOT || t < innerHeight * .6); });
    };
    addEventListener('scroll', onSpine, { passive: true }); onSpine();

    var fbar = $('.filters .wrap');
    var cats = [['all', t('Tout', 'All')]].concat(Object.keys(CT).map(function (k) { return [k, CT[k]]; }));
    fbar.innerHTML = cats.map(function (c, i) {
      var n = c[0] === 'all' ? P.length : P.filter(function (p) { return p.cat === c[0]; }).length;
      return '<button type="button" data-f="' + c[0] + '" aria-pressed="' + (i ? 'false' : 'true') + '">' + esc(c[1]) + '<small>' + n + '</small></button>';
    }).join('');
    $$('button', fbar).forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-f');
        $$('button', fbar).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        $$('.proj', all).forEach(function (c) {
          var p = byId(c.getAttribute('data-id'));
          c.style.display = (k === 'all' || p.cat === k) ? '' : 'none'; c.classList.add('in');
        });
        ['#tierAuto', '#tierIa', '#tierProduit'].forEach(function (t) {
          var sec = $(t);
          sec.style.display = $$('.proj', sec).some(function (c) { return c.style.display !== 'none'; }) ? '' : 'none';
        });
        zig(); list2.scrollLeft = 0; updRail(); onSpine();
        var top = all.getBoundingClientRect().top + scrollY - 150;
        if (scrollY > top) scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
      });
    });
  }

  /* ---------- Fiche détaillée : panneau latéral ---------- */
  var modal = $('#caseModal');
  var openCase = null;
  if (modal) {
    var body = $('.panel-body', modal), lastFocus = null, list = [], idx = 0;
    var visibleList = function () {
      var els = $$('.proj').filter(function (c) { return c.offsetParent !== null; });
      var ids = []; els.forEach(function (c) { var id = c.getAttribute('data-id'); if (ids.indexOf(id) < 0) ids.push(id); });
      return ids.length ? ids : P.map(function (p) { return p.id; });
    };
    var render = function () {
      var p = byId(list[idx]); if (!p) return;
      var res = p.metric
        ? '<div class="res"><b>' + esc(p.metric.v) + '</b><span>' + esc(p.result) + '<em>' + t('Chiffre ', 'Figure: ') + esc(p.metric.kind) + '</em></span></div>'
        : '<div class="res plain"><span>' + esc(p.result) + '</span></div>';
      body.innerHTML =
        '<div class="case-top"><span class="sector">' + esc(p.sector) + '</span>' + badgesHTML(p) + '</div>' +
        '<h2 id="mTitle">' + esc(p.name) + '</h2><p class="tagline">' + esc(p.title) + '</p>' +
        '<p class="pitch">' + esc(p.pitch) + '</p>' +
        '<div class="pipe-box"><div class="cap"><span>' + t('Le flux, étape par étape', 'The flow, step by step') + '</span><span><i>●</i> ' + t('étape assurée par l’IA', 'step handled by AI') + '</span></div>' + pipeHTML(p.chain) + '</div>' +
        '<div class="blk"><h4>' + t('Le problème', 'The problem') + '</h4><p>' + esc(p.problem) + '</p></div>' +
        '<div class="blk"><h4>' + t('Ce que fait le système', 'What the system does') + '</h4><ol class="sol">' + p.solution.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></div>' +
        '<div class="blk"><h4>' + t('Le résultat', 'The result') + '</h4>' + res + '</div>' +
        '<div class="blk"><h4>' + t('Outils', 'Tools') + '</h4><div class="chips">' + p.tools.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div></div>';
      $('#mCount').textContent = (idx + 1) + ' / ' + list.length;
      body.scrollTop = 0;
      body.classList.remove('show'); void body.offsetWidth; body.classList.add('show');
      if (!reduce) $$('.pipe', body).forEach(function (x) { x.classList.add('run'); });
      if (history.replaceState) history.replaceState(null, '', '#' + p.id);
    };
    openCase = function (id) {
      list = visibleList(); idx = Math.max(0, list.indexOf(id));
      if (list.indexOf(id) < 0) { list = P.map(function (p) { return p.id; }); idx = list.indexOf(id); }
      if (idx < 0) return;
      lastFocus = document.activeElement;
      render();
      modal.classList.add('open'); document.body.classList.add('lock');
      $('.modal-close', modal).focus({ preventScroll: true });
    };
    var close = function () {
      modal.classList.remove('open'); document.body.classList.remove('lock');
      if (history.replaceState) history.replaceState(null, '', location.pathname);
      lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
    };
    var move = function (d) { idx = (idx + d + list.length) % list.length; render(); };
    document.addEventListener('click', function (e) {
      var c = e.target.closest && e.target.closest('.proj'); if (c) openCase(c.getAttribute('data-id'));
    });
    document.addEventListener('keydown', function (e) {
      if (modal.classList.contains('open')) {
        if (e.key === 'Escape') close();
        else if (e.key === 'ArrowRight') move(1);
        else if (e.key === 'ArrowLeft') move(-1);
        return;
      }
      var c = e.target.closest && e.target.closest('.proj');
      if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openCase(c.getAttribute('data-id')); }
    });
    $$('[data-step]', modal).forEach(function (b) { b.addEventListener('click', function () { move(+b.getAttribute('data-step')); }); });
    $('.modal-close', modal).addEventListener('click', close);
    $('.modal-bg', modal).addEventListener('click', close);
    $('.panel-cta .btn', modal).addEventListener('click', function () { if ($('#contact')) close(); });
    if (location.hash.length > 1 && byId(location.hash.slice(1))) openCase(location.hash.slice(1));
  }

  /* ---------- Votre métier : explorateur de flux ---------- */
  var M = window.KZ_METIERS || [], tabs = $('#metTabs');
  if (tabs && M.length) {
    var flowsBox = $('#metFlows'), stage = $('#metStage'), swap = $('.swap', stage), exp = $('#explorer');
    var mi2 = 0, fi = 0, auto = null, paused = reduce || SHOT, visible = false;
    tabs.innerHTML = M.map(function (m, i) { return '<button type="button" role="tab" aria-selected="' + (i ? 'false' : 'true') + '" data-m="' + i + '">' + esc(m.label) + '</button>'; }).join('');
    var drawFlows = function () {
      flowsBox.innerHTML = M[mi2].flows.map(function (f, i) {
        return '<button type="button" role="tab" aria-selected="' + (i === fi ? 'true' : 'false') + '" data-f="' + i + '"><span class="o">' + esc(f.offer) + '</span><b>' + esc(f.name) + '</b><span class="tm"></span></button>';
      }).join('');
    };
    var drawStage = function (animate) {
      var f = M[mi2].flows[fi];
      var fill = function () {
        swap.innerHTML =
          '<div><span class="ov">' + esc(M[mi2].label) + ' · ' + esc(f.name) + '</span><h3>' + esc(f.title) + '</h3></div>' +
          '<div class="pipe-box">' + pipeHTML(f.chain) + '</div>' +
          '<div class="ba"><div class="before"><span class="k">' + t('Aujourd’hui', 'Today') + '</span><p>' + esc(f.before) + '</p></div><div class="after"><span class="k">' + t('Avec Kiziwa', 'With Kiziwa') + '</span><p>' + esc(f.after) + '</p></div></div>' +
          '<div class="foot-row"><span class="offer-tag">' + t('Offre', 'Offer') + ' <b>' + esc(f.offer) + '</b></span>' +
          (f.proof && byId(f.proof) ? '<button type="button" class="btn btn-g" data-proof="' + f.proof + '">' + t('Voir un système proche', 'See a similar system') + ' ' + ARROW + '</button>' : '<a class="btn btn-g" href="diagnostic.html">' + t('En parler au diagnostic', 'Discuss it in the assessment') + ' ' + ARROW + '</a>') + '</div>';
        if (!reduce && !SHOT) $$('.pipe', swap).forEach(function (x) { x.classList.add('run'); });
        stage.classList.remove('leaving');
      };
      if (animate && !reduce) { stage.classList.add('leaving'); setTimeout(fill, 380); } else fill();
    };
    var select = function (m, f, animate) {
      mi2 = m; fi = f;
      $$('button', tabs).forEach(function (b, i) { b.setAttribute('aria-selected', i === mi2 ? 'true' : 'false'); });
      drawFlows(); drawStage(animate); schedule();
    };
    var schedule = function () {
      clearTimeout(auto);
      if (paused || !visible) return;
      auto = setTimeout(function () {
        var nf = fi + 1, nm = mi2;
        if (nf >= M[mi2].flows.length) { nf = 0; nm = (mi2 + 1) % M.length; }
        select(nm, nf, true);
      }, 9000);
    };
    tabs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; select(+b.getAttribute('data-m'), 0, true); });
    flowsBox.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      paused = true; exp.classList.add('paused'); select(mi2, +b.getAttribute('data-f'), true);
    });
    stage.addEventListener('click', function (e) { var b = e.target.closest('[data-proof]'); if (b && openCase) openCase(b.getAttribute('data-proof')); });
    if (paused) exp.classList.add('paused');
    select(0, 0, false);
    if (hasIO) new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var was = visible; visible = e.isIntersecting;
        if (visible && !was) { drawFlows(); schedule(); } else if (!visible) clearTimeout(auto);
      });
    }, { threshold: 0.3 }).observe(exp);
  }

  /* ---------- Méthode : la ligne se remplit au défilement ---------- */
  var meth = $('#method');
  if (meth) {
    var ms = $$('.mstep', meth), line = $('.line', meth);
    var mUpd = function () {
      var r = meth.getBoundingClientRect(), p = SHOT ? 1 : Math.max(0, Math.min(1, (innerHeight * .7 - r.top) / (r.height * .9)));
      line && line.style.setProperty('--p', p);
      ms.forEach(function (s, i) { s.classList.toggle('lit', p >= i / (ms.length - 1) - .02); });
    };
    mUpd(); addEventListener('scroll', mUpd, { passive: true }); addEventListener('resize', mUpd);
  }

  /* ---------- FAQ : ouverture en douceur ---------- */
  $$('.faq details').forEach(function (d) {
    var s = $('summary', d), a = $('.ans', d);
    s.addEventListener('click', function (e) {
      if (reduce) return;
      e.preventDefault();
      if (d.open) {
        a.style.height = a.scrollHeight + 'px'; a.getBoundingClientRect(); a.style.height = '0px';
        setTimeout(function () { d.open = false; a.style.height = ''; }, 450);
      } else {
        d.open = true; var h = a.scrollHeight; a.style.height = '0px'; a.getBoundingClientRect(); a.style.height = h + 'px';
        setTimeout(function () { a.style.height = ''; }, 460);
      }
    });
  });

  /* ---------- Formulaire de contact (sans serveur : ouvre la messagerie) ---------- */
  var form = $('#contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var txt = 'Nom : ' + d.get('nom') + '\nEntreprise : ' + (d.get('entreprise') || '—') + '\nE-mail : ' + d.get('email') +
        '\nPays : ' + d.get('pays') + '\nBesoin : ' + d.get('besoin') + '\n\n' + d.get('message');
      location.href = 'mailto:contact@kiziwa.com?subject=' + encodeURIComponent('Demande de diagnostic — ' + (d.get('entreprise') || d.get('nom'))) + '&body=' + encodeURIComponent(txt);
    });
  }

  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();
})();
