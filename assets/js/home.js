/* The home page's behaviour. All copy is rendered as HTML by _layouts/home.html
   from _data/home/<lang>.yml; this only adds the current workflow step, store
   order by device and the remembered language. Without JS the page still shows
   every word. */
(function () {
  var lang = document.documentElement.lang === 'vi' ? 'vi' : 'en';

  /* ---------- language: remember the reader's choice, and send them back to it */
  document.querySelectorAll('.lang a[data-lang]').forEach(function (a) {
    a.addEventListener('click', function () { try { localStorage.setItem('mm-lang', a.dataset.lang); } catch (e) {} });
  });
  try {
    var saved = localStorage.getItem('mm-lang');
    var want = saved || ((navigator.language || '').indexOf('vi') === 0 ? 'vi' : null);
    if (want && want !== lang) {
      var target = document.querySelector('.lang a[data-lang="' + want + '"]');
      if (target) { location.replace(target.href + location.search + location.hash); return; }
    }
  } catch (e) {}

  /* ---------- workflow: mark the step in the middle of the screen */
  var steps = document.querySelectorAll('#flow .step');
  if (steps.length && 'IntersectionObserver' in window) {
    var show = function (el) { steps.forEach(function (s) { s.classList.toggle('on', s === el); }); };
    show(steps[0]);
    document.getElementById('flow').classList.add('live');
    /* .step has no box of its own on wide screens, so watch its text */
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) show(e.target.parentNode); });
    }, { rootMargin: '-50% 0px -50% 0px' });
    steps.forEach(function (s) { io.observe(s.querySelector('.stepText')); });
  }

  /* ---------- store buttons, by device */
  var ua = navigator.userAgent;
  /* iPadOS Safari calls itself a Mac; only the iPad has a touch screen */
  var isIPad = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  var os = isIPad || /iPhone|iPad|iPod/.test(ua) ? 'ios' : (/Android/.test(ua) ? 'android' : 'desktop');
  if (os !== 'desktop') document.documentElement.classList.add('isMobile');
  if (os === 'android') document.querySelectorAll('[data-stores]').forEach(function (el) {
    var play = el.querySelector('[data-os="android"]'); if (play) el.insertBefore(play, el.firstChild);
  });
  var first = document.querySelector('[data-stores] [data-os="' + os + '"]');
  document.querySelectorAll('[data-store-link]').forEach(function (a) {
    if (!first) return;
    a.href = first.href; a.target = '_blank'; a.rel = 'noopener';
    a.dataset.track = 'store_click'; a.dataset.detail = os; a.dataset.placement = 'header';
  });
})();
