/* Kiriwi — page Diagnostic : un formulaire court (6 champs), sans serveur.
   La demande s'ouvre dans la messagerie du visiteur, adressée à contact@kiriwi.com. */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var form = $('#dgForm');
  if (!form) return;
  var EN = document.documentElement.lang === 'en';
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var T = EN ? {
    pick: 'Choose your country',
    errName: 'Please tell us your name.',
    errMail: 'Please enter a valid email address.',
    errCo: 'Please tell us your company name.',
    errCountry: 'Please choose your country.',
    errWay: 'Please choose one option.',
    subject: 'Free assessment — ',
    hello: 'Hello,\n\nI would like to book a free 30-minute assessment.\n\n',
    thanks: '\n\nThank you,\n',
    L: ['Name', 'Email', 'Company', 'Country', 'Looking for', 'Need'],
    tz: ' (time zone ',
    none: 'not specified',
    copied: 'Request copied', nocopy: 'Copy not available', sep: ': '
  } : {
    pick: 'Choisissez votre pays',
    errName: 'Indiquez votre nom, s’il vous plaît.',
    errMail: 'Indiquez une adresse e-mail valide.',
    errCo: 'Indiquez le nom de votre entreprise.',
    errCountry: 'Choisissez votre pays.',
    errWay: 'Choisissez une réponse.',
    subject: 'Diagnostic gratuit — ',
    hello: 'Bonjour,\n\nJe souhaite réserver un diagnostic gratuit de 30 minutes.\n\n',
    thanks: '\n\nMerci,\n',
    L: ['Nom', 'E-mail', 'Entreprise', 'Pays', 'Ce qui m’amène', 'Besoin'],
    tz: ' (fuseau ',
    none: 'non précisé',
    copied: 'Demande copiée', nocopy: 'Copie impossible', sep: ' : '
  };

  /* Tous les pays, nommés dans la langue de la page */
  var CODES = 'AF AX AL DZ AS AD AO AI AQ AG AR AM AW AU AT AZ BS BH BD BB BY BE BZ BJ BM BT BO BQ BA BW BV BR IO BN BG BF BI CV KH CM CA KY CF TD CL CN CX CC CO KM CG CD CK CR CI HR CU CW CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FK FO FJ FI FR GF PF TF GA GM GE DE GH GI GR GL GD GP GU GT GG GN GW GY HT HM VA HN HK HU IS IN ID IR IQ IE IM IL IT JM JP JE JO KZ KE KI KP KR KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MQ MR MU YT MX FM MD MC MN ME MS MA MZ MM NA NR NP NL NC NZ NI NE NG NU NF MK MP NO OM PK PW PS PA PG PY PE PH PN PL PT PR QA RE RO RU RW BL SH KN LC MF PM VC WS SM ST SA SN RS SC SL SG SX SK SI SB SO ZA GS SS ES LK SD SR SJ SE CH SY TW TJ TZ TH TL TG TK TO TT TN TR TM TC TV UG UA AE GB US UM UY UZ VU VE VN VG VI WF EH YE ZM ZW'.split(' ');
  var lang = EN ? 'en' : 'fr';
  var dn = null; try { dn = new Intl.DisplayNames([lang], { type: 'region' }); } catch (e) {}
  var COUNTRIES = CODES.map(function (c) { return { c: c, n: dn ? dn.of(c) : c }; })
    .sort(function (a, b) { return a.n.localeCompare(b.n, lang); });
  var guess = (function () {
    var l = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    var m = /-([A-Z]{2})$/i.exec(l); return m ? m[1].toUpperCase() : '';
  })();
  var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var sel = form.elements.pays;
  sel.innerHTML = '<option value="">' + esc(T.pick) + '</option>' + COUNTRIES.map(function (c) {
    return '<option value="' + c.c + '"' + (c.c === guess ? ' selected' : '') + '>' + esc(c.n) + '</option>';
  }).join('');

  /* Validation douce, champ par champ */
  var setErr = function (name, msg) {
    var f = form.querySelector('[data-f="' + name + '"]'); if (!f) return;
    f.classList.toggle('bad', !!msg);
    var e = f.querySelector('.err'); if (e) e.textContent = msg || '';
  };
  var check = function (name) {
    var v = (form.elements[name] && form.elements[name].value || '').trim(), m = '';
    if (name === 'nom' && !v) m = T.errName;
    if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) m = T.errMail;
    if (name === 'entreprise' && !v) m = T.errCo;
    if (name === 'pays' && !v) m = T.errCountry;
    if (name === 'voie' && !form.querySelector('input[name="voie"]:checked')) m = T.errWay;
    setErr(name, m); return !m;
  };
  ['nom', 'email', 'entreprise', 'pays'].forEach(function (n) {
    var el = form.elements[n];
    el.addEventListener('blur', function () { if (el.value.trim()) check(n); });
    el.addEventListener('input', function () { if (el.closest('.bad')) check(n); });
  });
  Array.prototype.forEach.call(form.querySelectorAll('input[name="voie"]'), function (r) { r.addEventListener('change', function () { check('voie'); }); });

  var body = '';
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = ['nom', 'email', 'entreprise', 'pays', 'voie'].map(check).every(Boolean);
    if (!ok) { var b = form.querySelector('.bad input,.bad select'); if (b) b.focus(); return; }
    var d = form.elements, voie = form.querySelector('input[name="voie"]:checked');
    var pays = d.pays.options[d.pays.selectedIndex].text;
    var lines = [
      T.L[0] + T.sep + d.nom.value.trim(),
      T.L[1] + T.sep + d.email.value.trim(),
      T.L[2] + T.sep + d.entreprise.value.trim(),
      T.L[3] + T.sep + pays + (tz ? T.tz + tz + ')' : ''),
      T.L[4] + T.sep + voie.parentNode.textContent.trim(),
      T.L[5] + T.sep + (d.besoin.value.trim() || T.none)
    ];
    body = T.hello + lines.join('\n') + T.thanks + d.nom.value.trim();
    location.href = 'mailto:contact@kiriwi.com?subject=' + encodeURIComponent(T.subject + d.entreprise.value.trim()) + '&body=' + encodeURIComponent(body);
    form.classList.add('sent');
    var done = $('.dgf-done', form); done.hidden = false;
    $('.dgf-name', done).textContent = d.nom.value.trim().split(' ')[0];
    done.focus({ preventScroll: true });
  });
  var cp = $('.dgf-copy', form);
  if (cp) cp.addEventListener('click', function () {
    (navigator.clipboard ? navigator.clipboard.writeText(body) : Promise.reject()).then(function () { cp.textContent = T.copied; }, function () { cp.textContent = T.nocopy; });
  });
  var again = $('.dgf-edit', form);
  if (again) again.addEventListener('click', function () { form.classList.remove('sent'); $('.dgf-done', form).hidden = true; form.elements.nom.focus(); });

  /* Exemple prérempli pour les captures (?demo) */
  if (/[?&]demo/.test(location.search)) {
    form.elements.nom.value = 'Claire Martin'; form.elements.email.value = 'claire@atelier-conseil.com';
    form.elements.entreprise.value = 'Atelier Conseil';
  }

  /* Boutons qui ramènent au formulaire */
  Array.prototype.forEach.call(document.querySelectorAll('[data-focus-form]'), function (a) {
    a.addEventListener('click', function () { setTimeout(function () { form.elements.nom.focus({ preventScroll: true }); }, 700); });
  });
  /* Bouton collant (mobile) quand le formulaire n'est plus visible */
  var sticky = $('.dg-sticky');
  if (sticky && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { es.forEach(function (e) { sticky.classList.toggle('on', !e.isIntersecting && scrollY > 300); }); }, { threshold: 0 }).observe(form);
  }
  /* Défilé des systèmes construits */
  var names = $('#dgNames');
  if (names && window.KZ_PROJECTS) {
    var h = window.KZ_PROJECTS.map(function (p) { return '<span>' + esc(p.name) + '</span>'; }).join('');
    names.innerHTML = h + h;
  }
})();
