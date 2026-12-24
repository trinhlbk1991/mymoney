// Site analytics: Google Analytics 4 for visits and store button clicks.
//
// GA sets cookies, so visitors in the EEA, UK and Switzerland are asked first
// and nothing loads from Google until they accept. Everyone can turn it off on
// the privacy pages. Classic script, loaded deferred on every page.
(function () {
  var GA = 'G-046007GHQR';

  if (/^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(location.hostname)) return;

  // By the first part of the path, without the /vi prefix. Vietnamese pages
  // have their own slugs.
  var TYPES = {
    'auto-capture': 'feature', 'tu-ghi-giao-dich': 'feature', 'privacy-by-design': 'feature', 'quyen-rieng-tu': 'feature',
    guides: 'guide', 'huong-dan': 'guide',
    blog: 'blog',
    pricing: 'pricing', 'bang-gia': 'pricing',
    privacypolicy: 'legal', terms: 'legal', deleteaccount: 'legal',
    get: 'get',
  };

  function pageType(pathname) {
    var first = pathname.replace(/^\/vi(?=\/|$)/, '').replace(/(index)?\.html$/, '').split('/')[1];
    if (!first) return 'home';
    return TYPES.hasOwnProperty(first) ? TYPES[first] : 'other';
  }

  var page = pageType(location.pathname);
  var lang = document.documentElement.lang === 'vi' ? 'vi' : 'en';

  // ── consent ──────────────────────────────────────────────
  // EU and EEA countries with their outermost regions, the UK with its
  // islands and Gibraltar, and Switzerland.
  var ASK = ' AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GP GF MQ RE YT MF AX GB GG JE IM GI CH ';
  var TEXT = {
    en: ['Analytics cookies', 'May we use Google Analytics cookies to see which pages help people? The site works the same either way.', 'Accept', 'Decline', 'Details', 'Turn off Google Analytics', 'Turn on Google Analytics', '/privacypolicy/#website'],
    vi: ['Cookie phân tích', 'Cho phép chúng tôi dùng cookie Google Analytics để biết trang nào có ích cho mọi người nhé? Trang web vẫn hoạt động như nhau dù bạn chọn gì.', 'Đồng ý', 'Từ chối', 'Chi tiết', 'Tắt Google Analytics', 'Bật Google Analytics', '/vi/quyen-rieng-tu/#website'],
  }[lang];

  // null while undecided: events wait here, and are dropped on a no.
  var waiting = [];
  var on = null;

  function gtag() { window.dataLayer.push(arguments); }

  function track(event, detail, placement) {
    var params = { page_type: page, page_language: lang };
    if (detail) params.detail = detail;
    if (placement) params.placement = placement;
    if (on) gtag('event', event, params);
    else if (on === null) waiting.push([event, detail, placement]);
  }

  function saved() {
    try { return localStorage.getItem('ga'); } catch (e) { return null; }
  }

  function save(choice) {
    try { localStorage.setItem('ga', choice); } catch (e) {}
  }

  function allow() {
    on = true;
    window.dataLayer = window.dataLayer || [];
    gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    // `set`, and before `js`: Google's tag sends its page_view as soon as it
    // sees `js` and ignores what a `config` call carries. That page_view lacks
    // page_type and page_language, so it is off and we send our own below.
    gtag('set', {
      page_type: page,
      page_language: lang,
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      // This site only, not the rest of icedtealabs.com, for 13 months.
      cookie_domain: location.hostname,
      cookie_expires: 395 * 24 * 60 * 60,
    });
    gtag('js', new Date());
    gtag('config', GA);
    track('page_view');
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA;
    document.head.appendChild(s);
    waiting.splice(0).forEach(function (args) { track.apply(null, args); });
    showSwitch();
  }

  function refuse() {
    on = false;
    waiting = [];
    showSwitch();
  }

  // The on/off button on the privacy pages.
  function showSwitch() {
    var button = document.querySelector('[data-ga-switch]');
    if (!button) return;
    button.textContent = TEXT[on ? 5 : 6];
    button.hidden = false;
    button.onclick = function () {
      save(on ? 'no' : 'yes');
      if (on) {
        document.cookie.split(';').forEach(function (c) {
          var name = c.split('=')[0].trim();
          if (/^_ga/.test(name)) document.cookie = name + '=; Max-Age=0; path=/; domain=' + location.hostname;
        });
      }
      // The tag can't be unloaded, so start the page again without it.
      window['ga-disable-' + GA] = true;
      location.reload();
    };
  }

  function ask() {
    var style = document.createElement('style');
    style.textContent = '.ga-ask{position:fixed;z-index:50;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));max-width:440px;margin:0 auto;padding:16px 18px;border:1px solid var(--rule);border-radius:24px;background:var(--card);color:var(--ink);box-shadow:0 16px 40px -12px rgba(12,31,23,.4);font:500 14px/1.5 Manrope,system-ui,sans-serif;text-align:left}'
      + '.ga-ask p{margin:0 0 12px}.ga-ask a{color:var(--green-2);text-decoration:underline}.ga-ask div{display:flex;gap:10px}'
      + '.ga-ask button{flex:1;min-height:44px;border:1px solid var(--green);border-radius:999px;background:var(--card);color:var(--green-2);font:700 14px Manrope,system-ui,sans-serif;cursor:pointer}'
      + '.ga-ask button:focus-visible,.ga-ask a:focus-visible{outline:3px solid var(--green);outline-offset:2px}';
    var box = document.createElement('section');
    box.className = 'ga-ask';
    box.setAttribute('aria-label', TEXT[0]);
    // Fixed strings from TEXT above, nothing from the page or the URL.
    box.innerHTML = '<p>' + TEXT[1] + ' <a href="' + TEXT[7] + '">' + TEXT[4] + '</a></p>'
      + '<div><button type="button">' + TEXT[3] + '</button><button type="button">' + TEXT[2] + '</button></div>';
    var buttons = box.querySelectorAll('button');
    buttons[0].onclick = function () { save('no'); box.remove(); refuse(); };
    buttons[1].onclick = function () { save('yes'); box.remove(); allow(); };
    document.head.appendChild(style);
    document.body.appendChild(box);
  }

  function start() {
    var choice = saved();
    if (choice === 'yes') allow();
    else if (choice === 'no' || navigator.globalPrivacyControl) refuse();
    else {
      // Cloudflare answers this path itself, on every site it serves. No
      // answer means we don't know the country, so ask.
      fetch('/cdn-cgi/trace').then(function (r) { return r.ok ? r.text() : ''; }).catch(function () { return ''; }).then(function (text) {
        var country = /^loc=([A-Z]{2})$/m.exec(text);
        if (country && ASK.indexOf(' ' + country[1] + ' ') < 0) allow();
        else ask();
      });
    }

    // Tagged elements: data-track is the event, data-detail what was picked,
    // data-placement where on the page.
    document.addEventListener('click', function (e) {
      var el = e.target.closest && e.target.closest('[data-track]');
      if (el) track(el.dataset.track, el.dataset.detail, el.dataset.placement);
    }, true);
  }

  if (document.prerendering) document.addEventListener('prerenderingchange', start, { once: true });
  else start();
})();
