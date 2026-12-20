/* Kiziwa — interactions du site */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var ARROW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';

  /* ---------- En-tête ---------- */
  var nav = $('.nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 10); };
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    var burger = $('.burger');
    burger && burger.addEventListener('click', function () {
      var o = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', o ? 'true' : 'false');
    });
    $$('.menu a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); burger && burger.setAttribute('aria-expanded', 'false'); }); });
  }

  /* ---------- Apparition au défilement ---------- */
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }) : null;
  var watch = function (root) { $$('.rv', root).forEach(function (el) { io ? io.observe(el) : el.classList.add('in'); }); };
  if (/[?&]shot/.test(location.search) || /Headless/.test(navigator.userAgent)) document.documentElement.classList.add('shot');
  watch(document);

  /* ---------- Animation du héros : les flux qui se rejoignent ---------- */
  var vis = $('#flowVis');
  if (vis) {
    var NS = 'http://www.w3.org/2000/svg';
    var W = 640, H = 560, LX = 330, LY = 280;
    var src = ['E-mails', 'Formulaires', 'WhatsApp', 'Candidatures', 'Factures', 'Devis'];
    var out = ['Prospect qualifié', 'CRM à jour', 'Réponse < 1 min'];
    var colors = ['#00D9E8', '#165DFF', '#FFB366', '#165DFF', '#00D9E8', '#5b6fe6'];
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Des demandes dispersées (e-mails, formulaires, WhatsApp, candidatures, factures, devis) convergent vers Kiziwa et en ressortent organisées : prospect qualifié, CRM à jour, réponse en moins d’une minute.');
    svg.innerHTML =
      '<defs>' +
      '<radialGradient id="lk" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#dff6ff"/><stop offset="1" stop-color="#b9d0ff"/></radialGradient>' +
      '<linearGradient id="st" x1="0" x2="1"><stop offset="0" stop-color="#c9d6f2" stop-opacity=".2"/><stop offset="1" stop-color="#165DFF" stop-opacity=".55"/></linearGradient>' +
      '<linearGradient id="so" x1="0" x2="1"><stop offset="0" stop-color="#165DFF" stop-opacity=".7"/><stop offset="1" stop-color="#00D9E8" stop-opacity=".7"/></linearGradient>' +
      '<filter id="sh" x="-20%" y="-30%" width="140%" height="180%"><feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#0D1324" flood-opacity=".08"/></filter>' +
      '<filter id="gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>' +
      '</defs>';
    var gPaths = document.createElementNS(NS, 'g'); svg.appendChild(gPaths);
    var paths = [], outPaths = [];
    var sy = function (i) { return 52 + i * 91; };
    src.forEach(function (s, i) {
      var y = sy(i);
      var p = document.createElementNS(NS, 'path');
      p.setAttribute('d', 'M128 ' + y + ' C 215 ' + y + ', 205 ' + LY + ', ' + (LX - 88) + ' ' + LY);
      p.setAttribute('fill', 'none'); p.setAttribute('stroke', 'url(#st)'); p.setAttribute('stroke-width', '1.6');
      gPaths.appendChild(p); paths.push(p);
    });
    out.forEach(function (s, i) {
      var y = 150 + i * 130;
      var p = document.createElementNS(NS, 'path');
      p.setAttribute('d', 'M' + (LX + 88) + ' ' + LY + ' C 465 ' + LY + ', 455 ' + y + ', 492 ' + y);
      p.setAttribute('fill', 'none'); p.setAttribute('stroke', 'url(#so)'); p.setAttribute('stroke-width', '2');
      gPaths.appendChild(p); outPaths.push(p);
    });
    // Le lac
    var lake = document.createElementNS(NS, 'g');
    lake.innerHTML =
      '<ellipse cx="' + LX + '" cy="' + (LY + 6) + '" rx="120" ry="76" fill="#165DFF" opacity=".16" filter="url(#gl)"/>' +
      '<ellipse class="rip r1" cx="' + LX + '" cy="' + LY + '" rx="96" ry="62" fill="none" stroke="#165DFF" stroke-opacity=".22"/>' +
      '<ellipse class="rip r2" cx="' + LX + '" cy="' + LY + '" rx="96" ry="62" fill="none" stroke="#00D9E8" stroke-opacity=".3"/>' +
      '<ellipse cx="' + LX + '" cy="' + LY + '" rx="92" ry="58" fill="url(#lk)" stroke="#fff" stroke-width="2"/>' +
      '<text class="lake-sub" x="' + LX + '" y="' + (LY - 10) + '" text-anchor="middle">KIZIWA</text>' +
      '<text class="lake-label" x="' + LX + '" y="' + (LY + 22) + '" text-anchor="middle" font-style="italic">un seul flux</text>';
    svg.appendChild(lake);
    // Étiquettes
    var chip = function (x, y, w, label, color, cls) {
      var g = document.createElementNS(NS, 'g'); g.setAttribute('class', cls);
      g.innerHTML = '<rect x="' + x + '" y="' + (y - 18) + '" width="' + w + '" height="36" rx="18" fill="#fff" stroke="#E3E7EF" filter="url(#sh)"/>' +
        '<circle cx="' + (x + 18) + '" cy="' + y + '" r="4.5" fill="' + color + '"/>' +
        '<text x="' + (x + 31) + '" y="' + (y + 4.5) + '">' + label + '</text>';
      return g;
    };
    src.forEach(function (s, i) { svg.appendChild(chip(0, sy(i), 128, s, colors[i], 'src')); });
    out.forEach(function (s, i) {
      var g = chip(492, 150 + i * 130, 148, s, '#22c55e', 'out');
      g.querySelector('rect').setAttribute('stroke', '#cfe0ff');
      svg.appendChild(g);
    });
    var gDots = document.createElementNS(NS, 'g'); svg.appendChild(gDots);
    vis.appendChild(svg);

    // Rides du lac (animation SMIL légère)
    if (!reduce) {
      $$('.rip', svg).forEach(function (e, k) {
        e.innerHTML = '<animate attributeName="rx" values="92;132" dur="3.6s" begin="' + (k * 1.8) + 's" repeatCount="indefinite"/>' +
          '<animate attributeName="ry" values="58;84" dur="3.6s" begin="' + (k * 1.8) + 's" repeatCount="indefinite"/>' +
          '<animate attributeName="stroke-opacity" values=".35;0" dur="3.6s" begin="' + (k * 1.8) + 's" repeatCount="indefinite"/>';
      });
    }

    // Particules
    var lens = paths.map(function (p) { return p.getTotalLength(); });
    var olens = outPaths.map(function (p) { return p.getTotalLength(); });
    var dots = [];
    var mk = function (r, c) { var d = document.createElementNS(NS, 'circle'); d.setAttribute('r', r); d.setAttribute('fill', c); gDots.appendChild(d); return d; };
    for (var i = 0; i < 14; i++) {
      var k = i % 6;
      dots.push({ el: mk(3.4, colors[k]), path: k, out: false, t: Math.random(), sp: 0.0016 + Math.random() * 0.0012 });
    }
    for (var j = 0; j < 6; j++) {
      dots.push({ el: mk(3.4, '#165DFF'), path: j % 3, out: true, t: Math.random(), sp: 0.0028 + Math.random() * 0.0012 });
    }
    var place = function (d) {
      var p = d.out ? outPaths[d.path] : paths[d.path];
      var L = d.out ? olens[d.path] : lens[d.path];
      var pt = p.getPointAtLength(d.t * L);
      d.el.setAttribute('cx', pt.x.toFixed(1)); d.el.setAttribute('cy', pt.y.toFixed(1));
      var o = d.t < 0.08 ? d.t / 0.08 : (d.t > 0.9 ? (1 - d.t) / 0.1 : 1);
      d.el.setAttribute('opacity', o.toFixed(2));
    };
    dots.forEach(place);
    if (!reduce) {
      var running = true, last = 0;
      var tick = function (ts) {
        if (!running) return;
        var dt = last ? Math.min(ts - last, 50) : 16; last = ts;
        dots.forEach(function (d) {
          d.t += d.sp * dt / 16;
          if (d.t >= 1) { d.t = 0; if (!d.out) d.path = Math.floor(Math.random() * 6); else d.path = Math.floor(Math.random() * 3); }
          place(d);
        });
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (es) {
          es.forEach(function (e) {
            if (e.isIntersecting && !running) { running = true; last = 0; requestAnimationFrame(tick); }
            else if (!e.isIntersecting) running = false;
          });
        }).observe(vis);
      }
    }
  }

  /* ---------- Démonstration LeadFlow ---------- */
  var demo = $('#leadDemo');
  if (demo) {
    var steps = $$('.step', demo), clock = $('.clock span', demo), total = $('#demoTotal');
    var times = [0, 2, 6, 18, 19, 46800 + 3600 * 0];
    var base = 22 * 3600 + 14 * 60;
    var fmt = function (s) { var h = Math.floor(s / 3600) % 24, m = Math.floor(s / 60) % 60, x = s % 60; return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m + ':' + (x < 10 ? '0' : '') + x; };
    var timer = [];
    var play = function () {
      timer.forEach(clearTimeout); timer = [];
      steps.forEach(function (s) { s.classList.remove('on', 'now'); });
      clock.textContent = fmt(base); total.textContent = '—';
      steps.forEach(function (s, i) {
        timer.push(setTimeout(function () {
          steps.forEach(function (x) { x.classList.remove('now'); });
          s.classList.add('on', 'now');
          var t = parseInt(s.getAttribute('data-s'), 10);
          clock.textContent = s.getAttribute('data-clock') || fmt(base + t);
          if (i === 3) total.textContent = t + ' s';
        }, reduce ? 0 : 700 + i * 1150));
      });
    };
    $('.replay', demo).addEventListener('click', play);
    if ('IntersectionObserver' in window) {
      var once = false;
      new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && !once) { once = true; play(); } }); }, { threshold: 0.35 }).observe(demo);
    } else play();
  }

  /* ---------- Calculateur ---------- */
  var calc = $('#calc');
  if (calc) {
    var cur = 'EUR';
    var f = function (n) { return Math.round(n).toLocaleString('fr-FR').replace(/\u202f|\u00a0/g, ' '); };
    var sym = function () { return cur === 'EUR' ? ' €' : ' CHF'; };
    var upd = function () {
      var p = +$('#cPeople').value, h = +$('#cHours').value, c = +$('#cCost').value, a = +$('#cAuto').value;
      $$('input[type=range]', calc).forEach(function (r) { r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%'); });
      $('#oPeople').textContent = p + (p > 1 ? ' personnes' : ' personne');
      $('#oHours').textContent = h + ' h';
      $('#oCost').textContent = c + sym();
      $('#oAuto').textContent = a + ' %';
      var hoursYear = p * h * 46 * a / 100;
      var year = hoursYear * c;
      $('#rMonth').innerHTML = f(year / 12) + '<small>' + sym() + ' / mois</small>';
      $('#rYear').textContent = f(year) + sym();
      $('#rHours').textContent = f(hoursYear) + ' h';
      $('#rDays').textContent = f(hoursYear / 7) + ' jours';
    };
    $$('input[type=range]', calc).forEach(function (r) { r.addEventListener('input', upd); });
    $$('.cur button', calc).forEach(function (b) {
      b.addEventListener('click', function () {
        cur = b.getAttribute('data-c');
        $$('.cur button', calc).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        $('#cCost').value = cur === 'CHF' ? 55 : 35;
        upd();
      });
    });
    upd();
  }

  /* ---------- Réalisations ---------- */
  var P = window.KZ_PROJECTS || [], ST = window.KZ_STATUS || {}, CT = window.KZ_CATS || {};
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var chainHTML = function (c) {
    return '<div class="chain">' + c.map(function (n, i) {
      var ai = n.charAt(0) === '*';
      var node = '<span class="node' + (ai ? ' ai' : '') + '">' + esc(ai ? n.slice(1) : n) + '</span>';
      return i ? '<span class="lk"><i class="arr" aria-hidden="true"></i>' + node + '</span>' : node;
    }).join('') + '</div>';
  };
  var badgesHTML = function (p) {
    return '<div class="badges">' + p.status.map(function (s) { return '<span class="badge ' + s + '">' + (s === 'prime' && p.award ? esc(p.award) : ST[s]) + '</span>'; }).join('') + '</div>';
  };
  var cardHTML = function (p, big) {
    var m = p.metric ? '<div class="metric"><b>' + esc(p.metric.v) + '</b><span>' + esc(p.metric.l) + '<br><em>(' + esc(p.metric.kind) + ')</em></span></div>' : '';
    return '<button type="button" class="case rv' + (big && p.big ? ' big' : '') + '" data-id="' + p.id + '" aria-haspopup="dialog">' +
      '<div class="case-vis"><span class="sector">' + esc(p.sector) + '</span>' + chainHTML(p.chain) + '</div>' +
      '<div class="case-body">' + badgesHTML(p) + '<h3>' + esc(p.title) + '</h3><p>' + esc(p.pitch) + '</p>' + m +
      '<span class="more">Voir le détail ' + ARROW + '</span></div></button>';
  };
  var home = $('#workHome');
  if (home) {
    home.innerHTML = P.filter(function (p) { return p.featured <= 8; }).sort(function (a, b) { return a.featured - b.featured; }).map(function (p) { return cardHTML(p, true); }).join('');
    watch(home);
  }
  var all = $('#workAll');
  if (all) {
    var tiers = { auto: '#tierAuto', ia: '#tierIa', produit: '#tierProduit' };
    Object.keys(tiers).forEach(function (t) {
      var box = $(tiers[t] + ' .work-grid');
      box.innerHTML = P.filter(function (p) { return p.tier === t; }).sort(function (a, b) { return a.featured - b.featured; }).map(function (p) { return cardHTML(p, true); }).join('');
    });
    watch(all);
    var fbar = $('.filters .wrap');
    var cats = [['all', 'Tout']].concat(Object.keys(CT).map(function (k) { return [k, CT[k]]; }));
    fbar.innerHTML = cats.map(function (c, i) {
      var n = c[0] === 'all' ? P.length : P.filter(function (p) { return p.cat === c[0]; }).length;
      return '<button type="button" data-f="' + c[0] + '" aria-pressed="' + (i ? 'false' : 'true') + '">' + esc(c[1]) + '<small>' + n + '</small></button>';
    }).join('');
    $$('button', fbar).forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-f');
        $$('button', fbar).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        $$('.case', all).forEach(function (c) {
          var p = P.filter(function (x) { return x.id === c.getAttribute('data-id'); })[0];
          c.style.display = (k === 'all' || p.cat === k) ? '' : 'none';
          c.classList.add('in');
        });
        Object.keys(tiers).forEach(function (t) {
          var sec = $(tiers[t]);
          sec.style.display = $$('.case', sec).some(function (c) { return c.style.display !== 'none'; }) ? '' : 'none';
        });
        var top = $('#workAll').getBoundingClientRect().top + window.scrollY - 140;
        if (window.scrollY > top) window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
      });
    });
  }

  /* Fiche détaillée */
  var modal = $('#caseModal');
  if (modal) {
    var lastFocus = null;
    var open = function (id) {
      var p = P.filter(function (x) { return x.id === id; })[0]; if (!p) return;
      var m = p.metric ? '<div class="res"><b>' + esc(p.metric.v) + '</b><span>' + esc(p.result) + ' <em class="muted">(' + esc(p.metric.kind) + ')</em></span></div>' : '<p>' + esc(p.result) + '</p>';
      $('.modal-body', modal).innerHTML =
        '<div class="case-vis"><span class="sector">' + esc(p.sector) + '</span>' + chainHTML(p.chain) + '</div>' +
        '<div class="inner">' + badgesHTML(p) + '<h2 id="mTitle">' + esc(p.title) + '</h2>' +
        '<h4>Le problème</h4><p>' + esc(p.problem) + '</p>' +
        '<h4>La solution</h4><ul>' + p.solution.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' +
        '<h4>Le résultat</h4>' + m +
        '<h4>Outils</h4><div class="tools-l">' + p.tools.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' +
        '<div class="modal-cta"><span class="muted small">Réalisé par ' + esc(p.who) + ' · équipe Kiziwa</span>' +
        '<a class="btn btn-p" href="index.html#contact">Un besoin similaire ? ' + ARROW + '</a></div></div>';
      lastFocus = document.activeElement;
      modal.classList.add('open'); document.body.classList.add('lock');
      $('.modal-close', modal).focus();
      if (history.replaceState) history.replaceState(null, '', '#' + p.id);
    };
    var close = function () {
      modal.classList.remove('open'); document.body.classList.remove('lock');
      if (history.replaceState) history.replaceState(null, '', location.pathname);
      lastFocus && lastFocus.focus();
    };
    document.addEventListener('click', function (e) {
      var c = e.target.closest && e.target.closest('.case'); if (c) open(c.getAttribute('data-id'));
    });
    $('.modal-close', modal).addEventListener('click', close);
    $('.modal-bg', modal).addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('open')) close(); });
    if (location.hash.length > 1 && P.some(function (x) { return x.id === location.hash.slice(1); })) open(location.hash.slice(1));
  }

  /* ---------- Formulaire de contact (sans serveur : ouvre la messagerie) ---------- */
  var form = $('#contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var body = 'Nom : ' + d.get('nom') + '\nEntreprise : ' + (d.get('entreprise') || '—') + '\nE-mail : ' + d.get('email') +
        '\nPays : ' + d.get('pays') + '\nBesoin : ' + d.get('besoin') + '\n\n' + d.get('message');
      location.href = 'mailto:contact@kiziwa.com?subject=' + encodeURIComponent('Demande d’audit — ' + (d.get('entreprise') || d.get('nom'))) + '&body=' + encodeURIComponent(body);
    });
  }

  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();
})();
