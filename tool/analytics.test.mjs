// node --test tool/analytics.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const ANALYTICS = readFileSync(new URL('../assets/js/analytics.js', import.meta.url), 'utf8');
const ID = /var GA = '([^']+)'/.exec(ANALYTICS)[1];

const storage = (values = {}) => {
  const map = new Map(Object.entries(values));
  return { getItem: (k) => map.get(k) ?? null, setItem: (k, v) => map.set(k, String(v)) };
};

// Loads one page. `country` is what /cdn-cgi/trace answers; null makes that
// request fail.
async function load({ url = '/', country = 'US', local = storage(), lang = 'en', gpc = false, prerendering = false } = {}) {
  const at = new URL(url, 'https://mymoney.test');
  const listeners = {};
  const scripts = [];
  const buttons = [{}, {}];
  const asked = [];
  const toggle = { hidden: true };
  const cookies = [];
  const on = (type, fn) => (listeners[type] ||= []).push(fn);
  const page = {
    location: { hostname: at.hostname, pathname: at.pathname, reload: () => (page.reloaded = true) },
    navigator: { globalPrivacyControl: gpc },
    fetch: async () => { if (country === null) throw new Error('offline'); return { ok: true, text: async () => `ip=1.2.3.4\nloc=${country}\ntls=on\n` }; },
    document: {
      prerendering,
      get cookie() { return '_ga=1; other=2; _ga_ABC=3'; },
      set cookie(c) { cookies.push(c); },
      documentElement: { lang },
      head: { appendChild: (s) => s.src && scripts.push(s.src) },
      body: { appendChild: (box) => asked.push(box) },
      createElement: () => ({ setAttribute() {}, remove() {}, querySelectorAll: () => buttons }),
      querySelector: () => toggle,
      addEventListener: on,
    },
    localStorage: local,
  };
  page.window = page;
  vm.createContext(page);
  vm.runInContext(ANALYTICS, page);
  const settle = () => new Promise((resolve) => setImmediate(resolve));
  await settle();
  const calls = () => Array.from(page.dataLayer ?? [], (args) => [...args]);
  const emit = async (type, e) => { (listeners[type] || []).forEach((fn) => fn(e)); await settle(); };
  const store = { dataset: { track: 'store_click', detail: 'ios', placement: 'hero' } };
  return {
    page, local, buttons, asked, toggle, cookies, scripts, emit,
    google: () => scripts.some((src) => src === `https://www.googletagmanager.com/gtag/js?id=${ID}`),
    settings: () => calls().find((c) => c[0] === 'set')?.[1],
    commands: () => calls().map((c) => c[0]),
    events: () => calls().filter((c) => c[0] === 'event').map(([, name, params]) => [name, { ...params }]),
    click: () => emit('click', { target: { closest: () => store } }),
  };
}

const VIEW = ['page_view', { page_type: 'home', page_language: 'en' }];
const CLICK = ['store_click', { page_type: 'home', page_language: 'en', detail: 'ios', placement: 'hero' }];

test('outside the consent countries GA loads without asking', async () => {
  for (const country of ['US', 'VN', 'KR']) {
    const view = await load({ country });
    assert.deepEqual([view.google(), view.asked.length], [true, 0], country);
  }
});

test('consent countries, and an unknown one, are asked and nothing loads', async () => {
  for (const country of ['DE', 'FR', 'GB', 'CH', 'NO', 'XX1', null]) {
    const view = await load({ country });
    assert.deepEqual([view.google(), view.asked.length, view.page.dataLayer], [false, 1, undefined], String(country));
  }
});

test('accept loads GA and sends what waited; decline drops it', async () => {
  const yes = await load({ country: 'DE' });
  await yes.click();
  yes.buttons[1].onclick();
  assert.deepEqual([yes.google(), yes.events(), yes.local.getItem('ga')], [true, [VIEW, CLICK], 'yes']);
  const no = await load({ country: 'DE' });
  await no.click();
  no.buttons[0].onclick();
  await no.click();
  assert.deepEqual([no.google(), no.page.dataLayer, no.local.getItem('ga')], [false, undefined, 'no']);
});

test('a saved choice wins; Global Privacy Control is a no until there is one', async () => {
  assert.equal((await load({ country: 'US', local: storage({ ga: 'no' }) })).google(), false);
  const kept = await load({ country: 'DE', local: storage({ ga: 'yes' }), gpc: true });
  assert.deepEqual([kept.google(), kept.asked.length], [true, 0]);
  const gpc = await load({ country: 'US', gpc: true });
  assert.deepEqual([gpc.google(), gpc.asked.length], [false, 0]);
});

test('the privacy page button turns GA off, clears its cookies, and back on', async () => {
  const view = await load({ url: '/privacypolicy/' });
  assert.deepEqual([view.toggle.hidden, view.toggle.textContent], [false, 'Turn off Google Analytics']);
  view.toggle.onclick();
  assert.equal(view.local.getItem('ga'), 'no');
  assert.deepEqual(view.cookies.map((c) => c.split('=')[0]), ['_ga', '_ga_ABC']);
  assert.ok(view.page.reloaded && view.page[`ga-disable-${ID}`]);
  const off = await load({ url: '/privacypolicy/', local: view.local });
  assert.equal(off.toggle.textContent, 'Turn on Google Analytics');
  off.toggle.onclick();
  assert.equal(off.local.getItem('ga'), 'yes');
});

test('unusable storage still counts', async () => {
  const broken = () => { throw new Error('denied'); };
  assert.equal((await load({ local: { getItem: broken, setItem: broken } })).google(), true);
});

test('settings go before js, which starts the tag, with ad features off', async () => {
  const view = await load();
  assert.deepEqual(view.commands(), ['consent', 'set', 'js', 'config', 'event']);
  assert.deepEqual({ ...view.settings() }, {
    page_type: 'home', page_language: 'en', send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
    cookie_domain: 'mymoney.test', cookie_expires: 395 * 86400,
  });
});

test('nothing loads on localhost', async () => {
  const view = await load({ url: 'http://localhost:4000/' });
  assert.deepEqual([view.scripts.length, view.asked.length], [0, 0]);
});

test('page types and language', async () => {
  const types = {
    home: ['/', '/vi/', '/index.html'],
    feature: ['/auto-capture/', '/privacy-by-design/', '/vi/tu-ghi-giao-dich/', '/vi/quyen-rieng-tu/'],
    guide: ['/guides/', '/guides/safe-to-spend-budget/', '/vi/huong-dan/', '/vi/huong-dan/ngan-sach-moi-ngay/'],
    blog: ['/blog/', '/blog/year-end-money-review/', '/vi/blog/', '/vi/blog/lap-ngan-sach-tet/'],
    pricing: ['/pricing/', '/vi/bang-gia/'],
    legal: ['/privacypolicy/', '/terms/', '/deleteaccount/'],
    get: ['/get/'],
    other: ['/changelog/', '/404.html', '/constructor/'],
  };
  for (const [type, urls] of Object.entries(types)) {
    for (const url of urls) assert.equal((await load({ url })).settings().page_type, type, url);
  }
  assert.equal((await load({ url: '/vi/', lang: 'vi' })).settings().page_language, 'vi');
});

test('page views and store clicks carry page, detail and placement', async () => {
  const view = await load();
  await view.click();
  await view.emit('click', { target: { closest: () => null } });
  assert.deepEqual(view.events(), [VIEW, CLICK]);
});

test('a prerendered page counts once it is shown', async () => {
  const view = await load({ prerendering: true });
  assert.equal(view.google(), false);
  await view.emit('prerenderingchange', {});
  assert.equal(view.google(), true);
});
