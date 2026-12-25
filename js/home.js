(function () {
  'use strict';
  var W = window.WNV, A = W.activities;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var store = {
    get: function (k, d) { try { var v = JSON.parse(localStorage.getItem('wnv.' + k)); return v === null ? d : v; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('wnv.' + k, JSON.stringify(v)); } catch (e) { /* storage blocked: keep working without it */ } }
  };
  var state = { dest: '', cat: '', sort: 'pop', all: false };
  var wish = store.get('wish', []).filter(byId);
  var seen = store.get('seen', []).filter(byId);

  function byId(id) { return A.find(function (a) { return a.id === id; }); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function icon(n) { return '<svg class="i" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }
  function scene(a) { return '<svg class="scene ' + a.mood + '" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><use href="#s-' + a.scene + '"/></svg>'; }
  function toast(t) { var e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { e.classList.remove('on'); }, 2600); }

  /* ---------- cards ---------- */
  function heart(a) {
    var on = wish.indexOf(a.id) > -1;
    return '<button type="button" class="heart" data-heart="' + a.id + '" aria-pressed="' + on + '" aria-label="Save ' + esc(a.title) + '">' + icon('heart') + '</button>';
  }
  function rating(a) { return '<p class="rate">' + icon('star') + '<b>' + a.rating.toFixed(1) + '</b> (' + a.reviews.toLocaleString('en-IN') + ' reviews)</p>'; }
  function card(a) {
    return '<li class="card"><div class="art">' + photo(a) + '</div>' + heart(a) +
      '<div class="body"><p class="where">' + icon('map-pin') + W.destinations[a.dest] + ' · ' + a.time + '</p>' +
      '<h3><button type="button" data-open="' + a.id + '">' + esc(a.title) + '</button></h3>' + rating(a) +
      '<div class="foot"><button type="button" class="btn navy sm" data-open="' + a.id + '" aria-label="Book ' + esc(a.title) + '">Book now</button></div></div></li>';
  }
  function row(a) {
    return '<li class="rec"><div class="art">' + photo(a) + '</div><div class="body"><p class="where">' + icon('map-pin') + W.destinations[a.dest] + '</p>' +
      '<h3><button type="button" data-open="' + a.id + '">' + esc(a.title) + '</button></h3>' + rating(a) + '</div>' + heart(a) + '</li>';
  }

  /* ---------- packages ---------- */
  var term = '', packsOpen = !$('#packs-more'), FEW = 3;
  function nights(p) { return p.stay.reduce(function (n, s) { return n + s[1]; }, 0); }
  function stayLine(p) { return '<ol class="stay">' + p.stay.map(function (s) { return '<li><b>' + s[1] + 'N</b> ' + esc(s[0]) + '</li>'; }).join('') + '</ol>'; }
  /* Uses the photo when there is one, or the drawing */
  function photo(p) { return p.photo ? '<img src="img/home/' + p.photo + '" alt="' + esc(p.alt) + '" width="640" height="360" loading="lazy" decoding="async">' : scene(p); }
  function pack(p) {
    var n = nights(p);
    return '<li class="pack"><div class="art">' + photo(p) + '<span class="nd"><b>' + n + 'N</b><i></i><b>' + (n + 1) + 'D</b></span></div>' +
      '<div class="body"><h3>' + esc(p.name) + '</h3>' + stayLine(p) +
      '<ul class="inc"><li>' + icon('hotel') + 'Hotel</li><li>' + icon('utensils') + 'Breakfast</li><li>' + icon('car') + 'Transfers</li><li>' + icon('map-pin') + 'Sightseeing</li></ul>' +
      '<div class="pfoot"><button type="button" class="btn navy sm" data-pack="' + p.id + '" aria-label="View day plan for ' + esc(p.name) + '">View day plan</button><a class="btn ghost sm" target="_blank" rel="noopener" href="' + links('the ' + p.name + ' package, ' + n + 'N/' + (n + 1) + 'D').wa + '" aria-label="Enquire about ' + esc(p.name) + ' on WhatsApp">' + icon('message-circle') + 'Enquire</a></div></div></li>';
  }
  function paintPacks() {
    if (!$('#packs')) return;
    var list = W.packages.filter(function (p) { var n = nights(p); return !term || (term === 'short' ? n < 5 : term === 'mid' ? n === 5 : n > 5); }), b = $('#packs-more');
    $('#packs').innerHTML = list.map(pack).join('');
    $('#packs').classList.toggle('few', !packsOpen);
    $$('[data-term]').forEach(function (c) { c.setAttribute('aria-pressed', c.dataset.term === term); });
    if (!b) return;
    b.hidden = list.length <= FEW;
    b.setAttribute('aria-expanded', packsOpen);
    b.firstChild.textContent = packsOpen ? 'See fewer' : 'See all ' + list.length + ' packages';
  }
  function openPack(p) {
    var n = nights(p), has = A.filter(function (a) { return a.dest === p.id; }).length;
    $('#book').innerHTML = '<div class="trip-art">' + photo(p).replace('YMax', 'YMid') + '<span class="nd"><b>' + n + 'N</b><i></i><b>' + (n + 1) + 'D</b></span></div>' +
      '<div class="dlg-top"><h2 id="book-h"><span>' + esc(p.name) + '</span>, ' + n + ' nights ' + (n + 1) + ' days</h2>' + closeBtn() + '</div>' + stayLine(p) +
      '<ol class="days">' + p.plan.map(function (t, i) { return '<li><b>Day ' + (i + 1) + '</b><span>' + esc(t) + '</span></li>'; }).join('') + '</ol>' +
      '<h3>Included</h3><ul class="points">' + W.packageIncludes.map(function (t) { return '<li>' + icon('check') + esc(t) + '</li>'; }).join('') + '</ul><p class="note">' + esc(W.packageExcludes) + '</p>' +
      contact('the ' + p.name + ' package, ' + n + 'N/' + (n + 1) + 'D') +
      (has ? '<button type="button" class="link" data-dest="' + p.id + '">See the activities</button>' : '');
    open($('#book'));
  }

  /* ---------- activities grid ---------- */
  var sorters = {
    pop: function (a, b) { return b.reviews - a.reviews; }, rate: function (a, b) { return b.rating - a.rating || b.reviews - a.reviews; }
  };
  function matches() {
    return A.filter(function (a) {
      return (!state.cat || a.cat === state.cat) && (!state.dest || a.dest === state.dest);
    }).sort(sorters[state.sort]);
  }
  function paint() {
    if (!$('#grid')) return;
    var list = matches(), filtered = state.dest || state.cat, first = matchMedia('(min-width: 720px) and (max-width: 1079px)').matches ? 9 : 8, show = state.all || filtered ? list : list.slice(0, first);
    $('#grid').innerHTML = list.length ? show.map(card).join('') :
      '<li class="empty"><svg viewBox="0 0 400 300" class="scene dawn" aria-hidden="true"><use href="#s-balloon"/></svg><h3>Nothing matches that yet</h3><p>Try another place or category, or ask us and we will look for you.</p><div><button type="button" class="btn navy" data-clear>Clear filters</button><button type="button" class="btn ghost" data-service="Custom trip">Ask our team</button></div></li>';
    var bits = [];
    if (state.dest) bits.push(W.destinations[state.dest]);
    if (state.cat) bits.push(W.categories[state.cat]);
    var r = $('#result');
    r.innerHTML = filtered ? '<b>' + list.length + (list.length === 1 ? ' activity' : ' activities') + '</b>: ' + bits.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join(', ') + ' <button type="button" data-clear>Clear</button>' : '';
    $('#more').hidden = show.length === list.length;
    $('#more').textContent = 'Show all ' + list.length + ' activities';
    $$('.chip[data-cat]').forEach(function (c) { c.setAttribute('aria-pressed', c.dataset.cat === state.cat); });
    $('#sort').value = state.sort;
  }
  /* Pages without the activities list send the visitor to the tours page */
  function update(change, jump) {
    if (!$('#grid')) { location.href = 'tour.html?' + new URLSearchParams(change) + '#activities'; return; }
    Object.assign(state, change);
    paint();
    if (jump) $('#activities').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  }

  /* ---------- recommendations: follow what the visitor saved or opened ---------- */
  function recommend() {
    if (!$('#recs')) return;
    var taste = wish.concat(seen), score = {};
    taste.forEach(function (id) { var t = byId(id); score[t.dest] = (score[t.dest] || 0) + 2; score[t.cat] = (score[t.cat] || 0) + 3; });
    var pool = A.filter(function (a) { return taste.indexOf(a.id) < 0; }).sort(function (a, b) {
      return ((score[b.dest] || 0) + (score[b.cat] || 0)) - ((score[a.dest] || 0) + (score[a.cat] || 0)) || b.rating - a.rating || b.reviews - a.reviews;
    });
    $('#recs').innerHTML = pool.slice(0, 6).map(row).join('');
    if (taste.length) $('#rec-why').innerHTML = '<span>' + (wish.length ? 'Because you saved' : 'Because you looked at') + '</span> <span>' + esc(byId(taste[wish.length ? wish.length - 1 : 0]).title) + '</span>';
    else $('#rec-why').textContent = 'A mix to get you started. Save a few and this list will follow your taste.';
  }

  /* ---------- wishlist ---------- */
  function syncWish() {
    var b = $('#wish-count'); b.textContent = wish.length; b.hidden = !wish.length;
    $('#open-wish').setAttribute('aria-label', 'Wishlist, ' + wish.length + ' saved');
    $$('[data-heart]').forEach(function (h) { h.setAttribute('aria-pressed', wish.indexOf(h.dataset.heart) > -1); });
  }
  function paintWish() {
    $('#wish').innerHTML = '<div class="dlg-top"><h2 id="wish-h">Your wishlist</h2>' + closeBtn() + '</div>' + (wish.length ?
      '<ul class="wish-list">' + wish.map(byId).map(row).join('') + '</ul>' :
      '<div class="empty"><svg viewBox="0 0 400 300" class="scene dusk" aria-hidden="true"><use href="#s-maldives"/></svg><h3>No saved trips yet</h3><p>Tap the heart on any activity to keep it here.</p><div><button type="button" class="btn navy" data-browse>Browse activities</button></div></div>');
  }
  function toggle(id) {
    var i = wish.indexOf(id); if (i > -1) wish.splice(i, 1); else wish.push(id);
    store.set('wish', wish); syncWish(); toast(i > -1 ? 'Removed from wishlist' : 'Saved to wishlist');
    if ($('#wish').open) paintWish();
    if ($('#recs') && !$('#recs').contains(document.activeElement)) recommend();
  }

  /* ---------- dialogs ---------- */
  function closeBtn() { return '<button type="button" class="icon-btn" data-close aria-label="Close">' + icon('x') + '</button>'; }
  function open(d) { if (!d.open) d.showModal(); d.scrollTop = 0; }

  /* Static site: "booking" opens WhatsApp, the phone or email with the trip name already written */
  function links(what) {
    var msg = encodeURIComponent('Hello Wings N Voyages, I am interested in: ' + what + '. Please share availability and a quote.');
    return { wa: 'https://wa.me/' + W.whatsapp + '?text=' + msg, mail: 'mailto:' + W.email + '?subject=' + encodeURIComponent('Trip enquiry: ' + what) + '&amp;body=' + msg };
  }
  function contact(what) {
    var l = links(what);
    return '<p class="ask">Tell us your dates and group size. We reply with availability and a quote.</p>' +
      '<div class="send"><a class="btn gold" target="_blank" rel="noopener" href="' + l.wa + '">' + icon('message-circle') + 'Book on WhatsApp</a>' +
      '<a class="btn ghost" href="tel:+' + W.whatsapp + '">' + icon('phone') + 'Call us</a>' +
      '<a class="btn ghost" href="' + l.mail + '">' + icon('mail') + 'Email us</a></div>';
  }
  function openTrip(a, service) {
    var what = a ? a.title + ' (' + W.destinations[a.dest] + ')' : service;
    if (a) { seen = [a.id].concat(seen.filter(function (x) { return x !== a.id; })).slice(0, 6); store.set('seen', seen); recommend(); }
    $('#book').innerHTML = (a ? '<div class="trip-art">' + photo(a).replace('YMax', 'YMid') + '</div>' : '') +
      '<div class="dlg-top"><h2 id="book-h">' + esc(a ? a.title : service) + '</h2>' + closeBtn() + '</div>' +
      (a ? '<p class="where">' + icon('map-pin') + W.destinations[a.dest] + ' · ' + a.time + '</p>' + rating(a) + '<ul class="points">' + a.points.map(function (p) { return '<li>' + icon('check') + esc(p) + '</li>'; }).join('') + '</ul>' : '') +
      contact(what);
    open($('#book'));
  }

  /* ---------- menus ---------- */
  var burger = $('#burger'), wide = matchMedia('(min-width: 1080px)');
  function closeMenus(but) { $$('.has-menu > button').forEach(function (b) { if (b !== but) b.setAttribute('aria-expanded', 'false'); }); }
  function drawer(on) { document.body.classList.toggle('nav-open', on); burger.setAttribute('aria-expanded', on); burger.innerHTML = icon(on ? 'x' : 'menu'); }
  $$('.has-menu').forEach(function (li) {
    var b = $('button', li), t;
    li.addEventListener('pointerenter', function (e) { if (wide.matches && e.pointerType === 'mouse') { clearTimeout(t); closeMenus(b); b.setAttribute('aria-expanded', 'true'); } });
    li.addEventListener('pointerleave', function (e) { if (wide.matches && e.pointerType === 'mouse') t = setTimeout(function () { b.setAttribute('aria-expanded', 'false'); }, 140); });
    b.addEventListener('click', function (e) { closeMenus(b); b.setAttribute('aria-expanded', e.detail && wide.matches && matchMedia('(hover: hover)').matches ? 'true' : b.getAttribute('aria-expanded') !== 'true'); });
    li.addEventListener('focusout', function (e) { if (wide.matches && !li.contains(e.relatedTarget)) b.setAttribute('aria-expanded', 'false'); });
  });
  burger.addEventListener('click', function () { drawer(!document.body.classList.contains('nav-open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeMenus(); if (document.body.classList.contains('nav-open')) { drawer(false); burger.focus(); } } });

  /* ---------- side social icons: on small screens a button opens and closes them ---------- */
  var side = $('.side'), sideBtn = $('.side button');
  function openSide(on) { side.classList.toggle('on', on); sideBtn.setAttribute('aria-expanded', on); }
  if (side) {
    document.addEventListener('click', function (e) { openSide(sideBtn.contains(e.target) && !side.classList.contains('on')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && side.classList.contains('on')) { openSide(false); sideBtn.focus(); } });
  }

  /* ---------- one click handler for the whole page ---------- */
  document.addEventListener('click', function (e) {
    var dlg = e.target.closest('dialog');
    if (dlg && e.target === dlg) return dlg.close();
    var t = e.target.closest('[data-heart],[data-pack],[data-term],[data-open],[data-service],[data-dest],[data-cat],[data-sort],[data-clear],[data-close],[data-browse],[data-scroll],[data-photo]');
    if (!e.target.closest('.has-menu')) closeMenus();
    if (!t) { if (e.target.closest('.nav a')) drawer(false); return; }
    var d = t.dataset;
    if (t.tagName === 'A') e.preventDefault();
    if (d.heart) return toggle(d.heart);
    if ('close' in d) return dlg.close();
    if ('term' in d) { term = d.term; packsOpen = !$('#packs-more'); return paintPacks(); }
    if (d.scroll) { var r = $('#rail'); return r.scrollBy({ left: d.scroll * r.clientWidth * 0.8, behavior: calm ? 'auto' : 'smooth' }); }
    closeMenus(); drawer(false);
    if (dlg) dlg.close();
    if (d.pack) return openPack(W.packages.find(function (p) { return p.id === d.pack; }));
    if (d.open) return openTrip(byId(d.open));
    if ('photo' in d) { $('#book').innerHTML = '<div class="dlg-top"><h2 id="book-h">' + esc(d.photo) + '</h2>' + closeBtn() + '</div><img src="' + t.getAttribute('href') + '" alt="' + esc(d.photo) + '">'; return open($('#book')); }
    if (d.service) return openTrip(null, d.service);
    if ('browse' in d) return update({}, true);
    if ('clear' in d) return update({ dest: '', cat: '' });
    if (d.sort) return update({ dest: '', cat: '', sort: d.sort }, true);
    if (d.dest) return update({ dest: d.dest, cat: '' }, true);
    if (t.classList.contains('chip')) return update({ cat: d.cat });
    update({ dest: '', cat: d.cat }, true);
  });

  function on(s, ev, fn) { if ($(s)) $(s).addEventListener(ev, fn); }
  on('#sort', 'change', function () { update({ sort: this.value }); });
  on('#packs-more', 'click', function () {
    packsOpen = !packsOpen;
    paintPacks();
    if (packsOpen) $('#packs').children[FEW].querySelector('button').focus({ preventScroll: true });
    else { $('#packages').scrollIntoView({ behavior: 'instant' }); this.focus({ preventScroll: true }); }
  });
  on('#more', 'click', function () { update({ all: true }); });
  $('#open-wish').addEventListener('click', function () { paintWish(); open($('#wish')); });

  /* ---------- language: swaps text using js/lang.js, which loads only when needed ---------- */
  var words = null, slot = 0, was = new WeakMap();
  function say(t) {
    if (words[t]) return words[t][slot];
    var nums = [], k = t.replace(/\d+(?:[.,]\d+)*/g, function (n) { nums.push(n); return '#'; });
    if (nums.length && words[k]) return words[k][slot].replace(/#/g, function () { return nums.shift(); });
    if (t.indexOf(' · ') > 0) return t.split(' · ').map(say).join(' · ');
    if (/\.$/.test(t) && words[t.slice(0, -1)]) return words[t.slice(0, -1)][slot] + '.';
    return t;
  }
  function translate(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n = root.nodeType === 3 ? root : w.nextNode(), m, k, out;
    for (; n; n = w.nextNode()) {
      m = was.get(n);
      if (!m || n.nodeValue !== m.now) m = { en: n.nodeValue };
      k = m.en.trim().replace(/\s+/g, ' ');
      if (!k) continue;
      out = slot < 0 ? m.en : m.en.replace(m.en.trim(), function () { return say(k); });
      m.now = out; was.set(n, m);
      if (n.nodeValue !== out) n.nodeValue = out;
    }
  }
  var watch = new MutationObserver(function (list) {
    list.forEach(function (c) { if (c.type === 'characterData') translate(c.target); else c.addedNodes.forEach(function (n) { if (n.nodeType === 1 || n.nodeType === 3) translate(n); }); });
  });
  function speak(l) {
    if (l !== 'en' && !words) {
      var s = document.createElement('script'); s.src = $('script[src*="home.js"]').getAttribute('src').replace('home.js', 'lang.js');
      s.onload = function () { words = window.WNV_LANG.text; speak($('#lang').value); };
      return document.head.appendChild(s);
    }
    if (!words) return;
    slot = window.WNV_LANG.order.indexOf(l);
    document.documentElement.lang = l;
    translate(document.body);
    if (slot < 0) watch.disconnect(); else watch.observe(document.body, { childList: true, characterData: true, subtree: true });
  }
  $('#lang').addEventListener('change', function () { store.set('lang', this.value); speak(this.value); });

  /* ---------- start ---------- */
  var l = store.get('lang', 'en'); $('#lang').value = l; if (l !== 'en' && $('#lang').value === l) speak(l); else $('#lang').value = $('#lang').value || 'en';
  $('#yr').textContent = new Date().getFullYear();
  if (W.sampleData && $('#sample-note')) $('#sample-note').textContent = 'Preview listings: ratings are samples.';
  W.packages.forEach(function (p) { var c = $('[data-count=' + p.id + ']'); if (c) c.textContent = nights(p) + 'N / ' + (nights(p) + 1) + 'D package'; });
  new URLSearchParams(location.search).forEach(function (v, k) { if ((k === 'dest' && W.destinations[v]) || (k === 'cat' && W.categories[v]) || (k === 'sort' && sorters[v])) state[k] = v; });
  paintPacks(); paint(); recommend(); syncWish();
  var head = $('.header');
  addEventListener('scroll', function () { head.classList.toggle('stuck', scrollY > 40); }, { passive: true });
})();
