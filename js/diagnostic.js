/* Kiziwa — page Diagnostic : une demande menée comme une conversation */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var log = $('#cLog'), box = $('#cIn');
  if (!log || !box) return;
  var SHOT = document.documentElement.classList.contains('shot');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var ARROW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';

  /* Tous les pays, nommés en français par le navigateur */
  var CODES = 'AF AX AL DZ AS AD AO AI AQ AG AR AM AW AU AT AZ BS BH BD BB BY BE BZ BJ BM BT BO BQ BA BW BV BR IO BN BG BF BI CV KH CM CA KY CF TD CL CN CX CC CO KM CG CD CK CR CI HR CU CW CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FK FO FJ FI FR GF PF TF GA GM GE DE GH GI GR GL GD GP GU GT GG GN GW GY HT HM VA HN HK HU IS IN ID IR IQ IE IM IL IT JM JP JE JO KZ KE KI KP KR KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MQ MR MU YT MX FM MD MC MN ME MS MA MZ MM NA NR NP NL NC NZ NI NE NG NU NF MK MP NO OM PK PW PS PA PG PY PE PH PN PL PT PR QA RE RO RU RW BL SH KN LC MF PM VC WS SM ST SA SN RS SC SL SG SX SK SI SB SO ZA GS SS ES LK SD SR SJ SE CH SY TW TJ TZ TH TL TG TK TO TT TN TR TM TC TV UG UA AE GB US UM UY UZ VU VE VN VG VI WF EH YE ZM ZW'.split(' ');
  var dn = null; try { dn = new Intl.DisplayNames(['fr'], { type: 'region' }); } catch (e) {}
  var COUNTRIES = CODES.map(function (c) { return { c: c, n: dn ? dn.of(c) : c }; })
    .sort(function (a, b) { return a.n.localeCompare(b.n, 'fr'); });
  var guess = (function () {
    var l = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    var m = /-([A-Z]{2})$/i.exec(l); return m ? m[1].toUpperCase() : '';
  })();
  var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}

  var A = {};
  var STEPS = [
    { k: 'prenom', type: 'text', ph: 'Votre prénom', ac: 'given-name', req: true,
      q: function () { return ['Bonjour, et bienvenue chez Kiziwa.', 'Pour commencer, comment vous appelez-vous ?']; } },
    { k: 'entreprise', type: 'text', ph: 'Nom de votre entreprise', ac: 'organization', req: true,
      q: function () { return ['Enchantés, ' + A.prenom + '.', 'Quelle entreprise représentez-vous ?']; } },
    { k: 'email', type: 'email', ph: 'vous@entreprise.com', ac: 'email', req: true,
      q: function () { return ['Merci. À quelle adresse e-mail pouvons-nous vous envoyer les créneaux ?']; } },
    { k: 'pays', type: 'country',
      q: function () { return ['Dans quel pays êtes-vous ? Nous proposerons des créneaux sur votre fuseau horaire.']; } },
    { k: 'voie', type: 'chips', opts: ['Automatiser un processus', 'Un agent IA sur mesure, sur nos données', 'Je ne sais pas encore'],
      q: function () { return ['Qu’est-ce qui vous amène chez nous ?']; },
      react: function (v) {
        if (/^Automatiser/.test(v)) return 'Très bien. C’est souvent le plus rapide à rentabiliser.';
        if (/^Un agent/.test(v)) return 'Bonne nouvelle : vos données peuvent rester entièrement chez vous.';
        return 'C’est justement à cela que sert le diagnostic.';
      } },
    { k: 'domaine', type: 'chips', multi: true, opts: ['Prospects et ventes', 'Service client', 'Administratif et finance', 'RH et recrutement', 'Connaissance interne', 'Autre'],
      q: function () { return ['Où se situe la friction ? Plusieurs réponses possibles.']; } },
    { k: 'taille', type: 'chips', opts: ['1 à 10', '11 à 50', '51 à 200', 'Plus de 200'],
      q: function () { return ['Combien de personnes travaillent dans votre entreprise ?']; } },
    { k: 'tache', type: 'textarea', ph: 'Par exemple : nous répondons aux demandes de devis le lendemain…', req: false,
      q: function () { return ['Presque fini. Quelle tâche vous prend le plus de temps aujourd’hui ? Une phrase suffit.']; } },
    { k: 'moment', type: 'chips', opts: ['Le matin', 'L’après-midi', 'Peu importe'],
      q: function () { return ['Dernière question : quand préférez-vous échanger ?']; } }
  ];
  var i = 0, busy = false;

  var scrollLog = function () { log.scrollTop = log.scrollHeight; };
  var bubble = function (txt, who) {
    var b = document.createElement('div');
    b.className = 'msg ' + (who || 'bot');
    b.innerHTML = txt;
    log.appendChild(b); scrollLog();
    return b;
  };
  var typing = function () { return bubble('<span class="dots"><i></i><i></i><i></i></span>', 'bot typing'); };
  var say = function (lines, done) {
    if (SHOT || reduce) { lines.forEach(function (l) { bubble(esc(l)); }); if (done) done(); return; }
    var k = 0;
    (function next() {
      if (k >= lines.length) { if (done) done(); return; }
      var t = typing();
      setTimeout(function () { t.remove(); bubble(esc(lines[k++])); setTimeout(next, 180); }, 520 + Math.min(700, lines[k].length * 9));
    })();
  };
  var progress = function () {
    var n = Math.min(i + 1, STEPS.length);
    $('#cStep').textContent = (i >= STEPS.length ? STEPS.length : n) + ' / ' + STEPS.length;
    $('#cBar').style.transform = 'scaleX(' + (i / STEPS.length) + ')';
  };

  var backLink = function () {
    return i > 0 ? '<button type="button" class="c-back">' + '← Modifier ma réponse précédente</button>' : '<span class="c-hint">Appuyez sur Entrée pour continuer</span>';
  };
  var render = function () {
    var s = STEPS[i]; progress();
    var v = A[s.k];
    if (s.type === 'text' || s.type === 'email') {
      box.innerHTML = '<form class="c-form"><input type="' + s.type + '" name="' + s.k + '" placeholder="' + esc(s.ph) + '" autocomplete="' + s.ac + '" value="' + esc(v || '') + '" aria-label="' + esc(s.ph) + '"' + (s.type === 'email' ? ' inputmode="email"' : '') + '><button class="c-send" type="submit" aria-label="Envoyer">' + ARROW + '</button></form>' + backLink();
    } else if (s.type === 'textarea') {
      box.innerHTML = '<form class="c-form ta"><textarea name="' + s.k + '" rows="3" placeholder="' + esc(s.ph) + '" aria-label="Votre réponse">' + esc(v || '') + '</textarea><button class="c-send" type="submit" aria-label="Envoyer">' + ARROW + '</button></form><div class="c-row">' + backLink() + '<button type="button" class="c-skip">Passer cette question</button></div>';
    } else if (s.type === 'country') {
      var sel = v || guess;
      box.innerHTML = '<form class="c-form"><select name="pays" aria-label="Votre pays"><option value="">Choisissez votre pays</option>' +
        COUNTRIES.map(function (c) { return '<option value="' + c.c + '"' + (c.c === sel ? ' selected' : '') + '>' + esc(c.n) + '</option>'; }).join('') +
        '</select><button class="c-send" type="submit" aria-label="Envoyer">' + ARROW + '</button></form>' + backLink();
    } else {
      var cur = v ? (s.multi ? v : [v]) : [];
      box.innerHTML = '<div class="c-chips' + (s.multi ? ' multi' : '') + '">' + s.opts.map(function (o) {
        return '<button type="button" aria-pressed="' + (cur.indexOf(o) > -1) + '">' + esc(o) + '</button>';
      }).join('') + '</div>' + (s.multi ? '<button type="button" class="btn btn-p c-ok">Valider ' + ARROW + '</button>' : '') + backLink();
    }
    wire(s);
    var f = $('input,textarea,select', box);
    if (f && !SHOT && (i > 0 || matchMedia('(min-width: 900px)').matches)) f.focus({ preventScroll: true });
  };
  var err = function (t) { bubble(esc(t), 'bot warn'); };
  var wire = function (s) {
    var form = $('form', box);
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var el = form.elements[0], val = (el.value || '').trim();
        if (s.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) { err(val ? 'Cette adresse semble incomplète. Pouvez-vous la vérifier ?' : 'Il nous faut une adresse pour vous répondre.'); return; }
        if (s.req && !val) { err('Il nous manque juste cette réponse.'); return; }
        if (s.type === 'country') {
          if (!val) { err('Choisissez votre pays dans la liste.'); return; }
          var c = COUNTRIES.filter(function (x) { return x.c === val; })[0];
          answer(s, val, c ? c.n : val); return;
        }
        answer(s, val, val || 'Je passe cette question');
      });
      var ta = $('textarea', form);
      if (ta) ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event('submit')); } });
    }
    var chips = box.querySelectorAll('.c-chips button');
    Array.prototype.forEach.call(chips, function (b) {
      b.addEventListener('click', function () {
        if (s.multi) { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); return; }
        answer(s, b.textContent, b.textContent);
      });
    });
    var ok = $('.c-ok', box);
    if (ok) ok.addEventListener('click', function () {
      var sel = Array.prototype.filter.call(chips, function (b) { return b.getAttribute('aria-pressed') === 'true'; }).map(function (b) { return b.textContent; });
      if (!sel.length) { err('Choisissez au moins une réponse.'); return; }
      answer(s, sel, sel.join(', '));
    });
    var sk = $('.c-skip', box); if (sk) sk.addEventListener('click', function () { answer(s, '', 'Je passe cette question'); });
    var bk = $('.c-back', box); if (bk) bk.addEventListener('click', back);
  };
  var answer = function (s, val, shown) {
    if (busy) return; busy = true;
    A[s.k] = val; if (s.k === 'pays') A.paysNom = shown;
    var u = bubble(esc(shown), 'me'); u.setAttribute('data-step', i);
    box.innerHTML = '';
    i++; progress();
    var after = function () { busy = false; if (i < STEPS.length) ask(); else recap(); };
    var r = s.react && s.react(val);
    if (r) say([r], after); else after();
  };
  var ask = function () { say(STEPS[i].q(), render); };
  var back = function () {
    if (busy || i === 0) return;
    // Retire la dernière réponse et tout ce qui a suivi
    var mine = log.querySelectorAll('.msg.me[data-step="' + (i - 1) + '"]');
    var last = mine[mine.length - 1];
    if (last) { while (last.nextSibling) last.nextSibling.remove(); last.remove(); }
    i--; render();
  };

  var summary = function () {
    var L = [
      'Prénom : ' + A.prenom,
      'Entreprise : ' + A.entreprise,
      'E-mail : ' + A.email,
      'Pays : ' + (A.paysNom || A.pays) + (tz ? ' (fuseau ' + tz + ')' : ''),
      'Ce qui m’amène : ' + A.voie,
      'Où se situe la friction : ' + (A.domaine || []).join(', '),
      'Taille de l’entreprise : ' + A.taille + ' personnes',
      'Tâche la plus chronophage : ' + (A.tache || 'non précisée'),
      'Moment préféré : ' + A.moment
    ];
    return L;
  };
  var recap = function () {
    $('#cBar').style.transform = 'scaleX(1)';
    say(['Merci ' + A.prenom + ', c’est tout ce qu’il nous faut.', 'Voici votre demande. Vérifiez-la, puis envoyez-la.'], function () {
      var card = bubble('<div class="recap"><b>Votre demande de diagnostic</b><ul>' + summary().map(function (l) {
        var p = l.split(' : '); return '<li><span>' + esc(p[0]) + '</span>' + esc(p.slice(1).join(' : ')) + '</li>';
      }).join('') + '</ul></div>', 'bot wide');
      box.innerHTML = '<div class="c-final"><button type="button" class="btn btn-p c-sendall">Envoyer ma demande ' + ARROW + '</button>' + backLink() + '</div>';
      $('.c-sendall', box).addEventListener('click', send);
      $('.c-back', box).addEventListener('click', function () { i = STEPS.length; back(); });
    });
  };
  var send = function () {
    var subject = 'Diagnostic gratuit — ' + A.entreprise;
    var body = 'Bonjour,\n\nJe souhaite réserver un diagnostic gratuit de 30 minutes.\n\n' + summary().join('\n') + '\n\nMerci,\n' + A.prenom;
    location.href = 'mailto:contact@kiziwa.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    box.innerHTML = '';
    say(['Votre messagerie vient de s’ouvrir avec votre demande déjà rédigée : il ne reste qu’à appuyer sur « Envoyer ».', 'Nous vous répondons sous 24 h ouvrées avec des créneaux. À très vite, ' + A.prenom + ' !'], function () {
      box.innerHTML = '<div class="c-final"><button type="button" class="btn btn-g c-copy">Copier ma demande</button><span class="c-hint">Votre messagerie ne s’est pas ouverte ? Copiez la demande et écrivez-nous à contact@kiziwa.com.</span></div>';
      $('.c-copy', box).addEventListener('click', function (e) {
        var t = body; var b = e.currentTarget;
        (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { b.textContent = 'Demande copiée'; }, function () { b.textContent = 'Copie impossible'; });
      });
    });
  };

  /* Démarrage */
  var demo = /[?&]demo/.test(location.search);
  if (demo) {
    A = { prenom: 'Claire', entreprise: 'Atelier Conseil', email: 'claire@atelier-conseil.com' };
    bubble(esc('Bonjour, et bienvenue chez Kiziwa.')); bubble(esc('Pour commencer, comment vous appelez-vous ?'));
    bubble('Claire', 'me').setAttribute('data-step', 0);
    bubble(esc('Enchantés, Claire.')); bubble(esc('Quelle entreprise représentez-vous ?'));
    bubble('Atelier Conseil', 'me').setAttribute('data-step', 1);
    bubble(esc('Merci. À quelle adresse e-mail pouvons-nous vous envoyer les créneaux ?'));
    bubble('claire@atelier-conseil.com', 'me').setAttribute('data-step', 2);
    i = 3; say(STEPS[3].q(), render);
  } else ask();

  /* Boutons qui ramènent à la conversation */
  Array.prototype.forEach.call(document.querySelectorAll('[data-focus-chat]'), function (a) {
    a.addEventListener('click', function () { setTimeout(function () { var f = $('input,textarea,select,button', box); if (f) f.focus({ preventScroll: true }); }, 700); });
  });
  /* Bouton collant (mobile) quand la conversation n'est plus visible */
  var sticky = $('.dg-sticky'), chat = $('#chat');
  if (sticky && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { es.forEach(function (e) { sticky.classList.toggle('on', !e.isIntersecting && scrollY > 300); }); }, { threshold: 0 }).observe(chat);
  }
  /* Défilé des systèmes construits */
  var names = $('#dgNames');
  if (names && window.KZ_PROJECTS) {
    var h = window.KZ_PROJECTS.map(function (p) { return '<span>' + esc(p.name) + '</span>'; }).join('');
    names.innerHTML = h + h;
  }
})();
