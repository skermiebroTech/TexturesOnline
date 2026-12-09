// Public pages, crawlable URLs and routing on a built site served like GitHub Pages.
//   NODE_PATH=$(npm root -g) node tests/e2e/seo/pages.e2e.mjs [distDir]
// Without distDir the site is built into a temp folder first. Env:
//   SEO_BASE=/TexturesOnline/   mount path (default "/TexturesOnline/", a GitHub project site)
//   SEO_SCREENS=<dir>           also save screenshots of every page with JavaScript off and on
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { startPagesServer } from './pages-server.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const ROOT = resolve(fileURLToPath(new URL('../../..', import.meta.url)));
const BASE = process.env.SEO_BASE ?? '/TexturesOnline/';
const SHOTS = process.env.SEO_SCREENS;
let dist = process.argv[2];
let tmp = null;
if (!dist) {
  tmp = mkdtempSync(join(tmpdir(), 'seo-dist-'));
  dist = join(tmp, 'dist');
  execFileSync(process.execPath, [join(ROOT, 'node_modules/vite/bin/vite.js'), 'build', '--outDir', dist, '--emptyOutDir', '--logLevel', 'warn'], { cwd: ROOT, stdio: 'inherit' });
}
if (SHOTS) mkdirSync(SHOTS, { recursive: true });

const PAGES = [
  { path: '', tool: 'home', ready: '.home .hero-title' },
  { path: 'textures/', tool: 'textures', ready: '[data-tool-intro="textures"].is-below' },
  { path: 'painting-maker/', tool: 'textures', ready: '[data-tool-intro="painting"].is-below' },
  { path: 'gui-maker/', tool: 'textures', ready: '[data-tool-intro="gui"].is-below' },
  { path: 'music-disc-maker/', tool: 'textures', ready: '[data-tool-intro="disc"].is-below' },
  { path: 'enchantment-glint-maker/', tool: 'textures', ready: '[data-tool-intro="glint"].is-below' },
  { path: 'texture-pack-converter/', tool: 'convert', ready: '[data-tool-intro="converter"].is-below' },
  { path: 'merge-texture-packs/', tool: 'merge', ready: '[data-tool-intro="merge"].is-below' },
  { path: 'pack-doctor/', tool: 'doctor', ready: '[data-tool-intro="doctor"].is-below' },
  { path: 'totem-maker/', tool: 'totem', ready: '[data-tool-intro="totem"].is-below' },
  { path: 'font-maker/', tool: 'fonts', ready: '[data-tool-intro="fonts"].is-below' },
  { path: 'skins/', tool: 'skins', ready: '[data-tool-intro="skins"].is-below' },
  { path: 'skin-pack-maker/', tool: 'skins', ready: '[data-tool-intro="skinpack"].is-below' },
  { path: 'cape-maker/', tool: 'skins', ready: '[data-tool-intro="cape"].is-below' },
  { path: 'shaders/', tool: 'shaders', ready: '[data-tool-intro="shaders"].is-below' },
  { path: 'help/', tool: 'help', ready: '.help .help-section' },
  { path: 'about/', tool: 'help', ready: '.about-page .diff-list' },
  { path: 'guides/', tool: 'help', ready: '.guides-index .guide-card' },
  { path: 'guides/make-a-texture-pack/', tool: 'help', ready: '.guide-page h1' },
  { path: 'guides/minecraft-pack-format-versions/', tool: 'help', ready: '.formats-table' },
  { path: 'guides/minecraft-26-4-texture-pack-changes/', tool: 'help', ready: '.guide-page .guide-code' },
  { path: 'guides/install-resource-packs/', tool: 'help', ready: '.guide-page .guide-tabs' },
  { path: 'guides/texture-pack-not-working/', tool: 'help', ready: '.guide-page h1' },
  { path: 'guides/make-a-bedrock-skin-pack/', tool: 'help', ready: '.guide-page .guide-tabs' },
  { path: 'guides/make-3d-items-texture-pack/', tool: 'help', ready: '.guide-page .guide-code' },
  { path: 'guides/make-a-pvp-texture-pack/', tool: 'help', ready: '.guide-page .guide-code' },
  { path: 'guides/make-a-pbr-texture-pack/', tool: 'help', ready: '.guide-page .guide-code' },
  { path: 'guides/rename-items-texture-pack/', tool: 'help', ready: '.guide-page .guide-code' },
  { path: 'guides/make-animated-textures/', tool: 'help', ready: '.guide-page .guide-code' },
  { path: 'guides/make-a-custom-totem/', tool: 'help', ready: '.guide-page .guide-code' },
];

// Translated pages: language folder, html lang, the help link's label and a phrase of the page.
const LANGS = [
  { code: 'de', lang: 'de', help: 'Hilfe', name: 'Deutsch' },
  { code: 'es', lang: 'es', help: 'Ayuda', name: 'Español' },
  { code: 'pt-br', lang: 'pt-BR', help: 'Ajuda', name: 'Português (Brasil)' },
  { code: 'ja', lang: 'ja', help: 'ヘルプ', name: '日本語' },
  { code: 'ru', lang: 'ru', help: 'Помощь', name: 'Русский' },
  { code: 'fr', lang: 'fr', help: 'Aide', name: 'Français' },
  { code: 'pl', lang: 'pl', help: 'Pomoc', name: 'Polski' },
];
const LOCALIZED = LANGS.flatMap((l) => [
  { lang: l, path: `${l.code}/`, tool: 'home', ready: '.home .hero-title' },
  { lang: l, path: `${l.code}/textures/`, tool: 'textures', ready: '[data-tool-intro="textures"].is-below' },
  { lang: l, path: `${l.code}/painting-maker/`, tool: 'textures', ready: '[data-tool-intro="painting"].is-below' },
  { lang: l, path: `${l.code}/gui-maker/`, tool: 'textures', ready: '[data-tool-intro="gui"].is-below' },
  { lang: l, path: `${l.code}/music-disc-maker/`, tool: 'textures', ready: '[data-tool-intro="disc"].is-below' },
  { lang: l, path: `${l.code}/enchantment-glint-maker/`, tool: 'textures', ready: '[data-tool-intro="glint"].is-below' },
  { lang: l, path: `${l.code}/skin-pack-maker/`, tool: 'skins', ready: '[data-tool-intro="skinpack"].is-below' },
  { lang: l, path: `${l.code}/cape-maker/`, tool: 'skins', ready: '[data-tool-intro="cape"].is-below' },
  { lang: l, path: `${l.code}/help/`, tool: 'help', ready: '.help .help-section' },
  { lang: l, path: `${l.code}/guides/`, tool: 'help', ready: '.guides-index .guide-card' },
  { lang: l, path: `${l.code}/guides/make-a-texture-pack/`, tool: 'help', ready: '.guide-page h1' },
  { lang: l, path: `${l.code}/totem-maker/`, tool: 'totem', ready: '[data-tool-intro="totem"].is-below' },
  { lang: l, path: `${l.code}/font-maker/`, tool: 'fonts', ready: '[data-tool-intro="fonts"].is-below' },
  { lang: l, path: `${l.code}/guides/make-a-bedrock-skin-pack/`, tool: 'help', ready: '.guide-page .guide-tabs' },
  { lang: l, path: `${l.code}/guides/make-3d-items-texture-pack/`, tool: 'help', ready: '.guide-page .guide-code' },
  { lang: l, path: `${l.code}/guides/make-a-pvp-texture-pack/`, tool: 'help', ready: '.guide-page .guide-code' },
  { lang: l, path: `${l.code}/guides/make-a-pbr-texture-pack/`, tool: 'help', ready: '.guide-page .guide-code' },
  { lang: l, path: `${l.code}/guides/rename-items-texture-pack/`, tool: 'help', ready: '.guide-page .guide-code' },
  { lang: l, path: `${l.code}/guides/make-animated-textures/`, tool: 'help', ready: '.guide-page .guide-code' },
  { lang: l, path: `${l.code}/guides/make-a-custom-totem/`, tool: 'help', ready: '.guide-page .guide-code' },
  { lang: l, path: `${l.code}/guides/minecraft-26-4-texture-pack-changes/`, tool: 'help', ready: '.guide-page .guide-code' },
]);

let failed = 0;
const ok = (msg) => console.log(`  ok - ${msg}`);
const check = (cond, msg, detail = '') => {
  if (cond) ok(msg);
  else {
    failed++;
    console.log(`  not ok - ${msg} ${detail}`);
  }
};

const exe = ['/opt/pw-browsers/chromium-1194/chrome-linux/chrome', '/opt/pw-browsers/chromium/chrome-linux/chrome'].find((p) => existsSync(p));
const server = await startPagesServer({ dist, base: BASE });
// A project path is served as on GitHub Pages: the 404 fallback finds the site root from a
// *.github.io host name, so that host is mapped to the local server.
const HOST = BASE === '/' ? '127.0.0.1' : 'skermiebrotech.github.io';
const base = server.url.replace('127.0.0.1', HOST);
const browser = await chromium.launch({
  executablePath: exe,
  args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', `--host-resolver-rules=MAP ${HOST} 127.0.0.1`],
});

async function newPage(js = true) {
  const ctx = await browser.newContext({ javaScriptEnabled: js, viewport: { width: 1280, height: 900 }, colorScheme: 'dark', reducedMotion: 'reduce' });
  // Only the site itself (the start screens work without game files).
  await ctx.route((url) => url.hostname !== HOST, (r) => r.abort());
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => {
    if (m.type() === 'error' && !/Failed to load resource|net::ERR_/.test(m.text())) errors.push(m.text());
  });
  return { ctx, page, errors };
}

try {
  console.log(`# site at ${base}`);

  // ---- JavaScript off: prerendered content
  {
    const { ctx, page } = await newPage(false);
    for (const p of PAGES) {
      const res = await page.goto(base + p.path, { waitUntil: 'load' });
      const h1 = (await page.locator('main h1').first().innerText()).trim();
      const text = (await page.locator('main').innerText()).length;
      const canonical = await page.getAttribute('link[rel="canonical"]', 'href');
      check(res.status() === 200 && h1 && text > 800 && canonical?.endsWith(`/${p.path}`), `no-JS ${p.path || '/'}: "${h1}" (${text} chars)`, `status ${res.status()} canonical ${canonical}`);
      const visible = await page.locator('main h1').first().isVisible();
      check(visible, `no-JS ${p.path || '/'} content is visible`);
      if (SHOTS) await page.screenshot({ path: join(SHOTS, `nojs-${p.path.replace(/\//g, '_') || 'home'}.png`), fullPage: false });
    }
    // Translated pages without JavaScript: their own language, content and language links
    for (const p of LOCALIZED) {
      const res = await page.goto(base + p.path, { waitUntil: 'load' });
      const h1 = (await page.locator('main h1').first().innerText()).trim();
      const text = (await page.locator('main').innerText()).length;
      const lang = await page.getAttribute('html', 'lang');
      const canonical = await page.getAttribute('link[rel="canonical"]', 'href');
      const hreflangs = await page.$$eval('link[rel="alternate"][hreflang]', (ls) => ls.map((l) => l.hreflang));
      const help = (await page.locator('.mainnav a[data-tool="help"]').innerText()).trim();
      const visible = await page.locator('main h1').first().isVisible();
      check(
        res.status() === 200 && h1 && text > 800 && visible && lang === p.lang.lang && canonical?.endsWith(`/${p.path}`) && help === p.lang.help && hreflangs.includes('x-default') && hreflangs.includes(p.lang.lang),
        `no-JS ${p.path}: "${h1}" (${text} chars, lang ${lang})`,
        `status ${res.status()} canonical ${canonical} help ${help} hreflang ${hreflangs}`,
      );
      if (SHOTS) await page.screenshot({ path: join(SHOTS, `nojs-${p.path.replace(/\//g, '_')}.png`), fullPage: false });
    }
    await ctx.close();
  }

  // ---- JavaScript on: each page boots into the right view
  {
    const { ctx, page, errors } = await newPage(true);
    for (const p of PAGES) {
      await page.goto(base + p.path, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector(p.ready, { timeout: 20000 });
      const tool = await page.evaluate(() => document.documentElement.dataset.tool);
      const robots = await page.getAttribute('meta[name="robots"]', 'content');
      check(tool === p.tool && robots?.startsWith('index'), `JS ${p.path || '/'} boots the ${p.tool} view`, `tool=${tool} robots=${robots}`);
      if (SHOTS) {
        await page.waitForTimeout(600);
        await page.screenshot({ path: join(SHOTS, `js-${p.path.replace(/\//g, '_') || 'home'}.png`), fullPage: false });
      }
    }
    check(errors.length === 0, 'no console errors while booting public pages', errors.join('\n'));
    await ctx.close();
  }

  // ---- JavaScript on: translated pages boot in their language (the tool editors stay English)
  {
    const { ctx, page, errors } = await newPage(true);
    for (const p of LOCALIZED) {
      await page.goto(base + p.path, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector(p.ready, { timeout: 20000 });
      const state = await page.evaluate(() => ({
        tool: document.documentElement.dataset.tool,
        lang: document.documentElement.lang,
        help: document.querySelector('.mainnav a[data-tool="help"]')?.textContent?.trim(),
        footerLang: document.querySelector('.site-footer .lang-switch a[aria-current="true"]')?.getAttribute('hreflang'),
        robots: document.querySelector('meta[name="robots"]')?.getAttribute('content'),
        intro: document.querySelector('[data-tool-intro].is-below h2')?.textContent ?? null,
        h1: document.querySelector('main h1')?.textContent ?? null,
      }));
      // The intro under a tool must be the translated one: same heading as the prerendered page.
      const res = await page.request.get(server.url + p.path);
      const html = await res.text();
      const prerenderedH1 = /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(html)?.[1].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&') ?? '';
      const heading = state.intro ?? state.h1;
      check(
        state.tool === p.tool && state.lang === p.lang.lang && state.help === p.lang.help && state.footerLang === p.lang.lang && state.robots?.startsWith('index') && heading === prerenderedH1,
        `JS ${p.path} boots in ${p.lang.code} (${p.tool})`,
        JSON.stringify({ ...state, prerenderedH1 }),
      );
      if (SHOTS) {
        await page.waitForTimeout(400);
        await page.screenshot({ path: join(SHOTS, `js-${p.path.replace(/\//g, '_')}.png`), fullPage: false });
      }
    }
    check(errors.length === 0, 'no console errors while booting translated pages', errors.join('\n'));
    await ctx.close();
  }

  // ---- In-app navigation keeps the language; the switcher changes it without a reload
  {
    const { ctx, page, errors } = await newPage(true);
    await page.goto(`${base}de/`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.home .tool-card');
    await page.evaluate(() => (window.__stay = 1));
    await page.click('.mainnav a[data-tool="skins"]');
    await page.waitForSelector('[data-tool-intro="skins"].is-below');
    const introDe = await page.locator('[data-tool-intro="skins"] h2').first().innerText();
    check(page.url() === `${base}de/skins/` && (await page.evaluate(() => window.__stay)) === 1, 'German nav link -> /de/skins/ without a reload', page.url());
    check(/Skin/.test(introDe) && (await page.evaluate(() => document.documentElement.lang)) === 'de', 'tool intro below the editor is German', introDe);
    check((await page.getAttribute('link[rel="canonical"]', 'href'))?.endsWith('/de/skins/'), 'canonical follows to /de/skins/');
    const alts = await page.$$eval('link[rel="alternate"][hreflang]', (ls) => ls.map((l) => `${l.hreflang}=${new URL(l.href).pathname}`).sort());
    check(alts.includes('de=/de/skins/') && alts.includes('x-default=/skins/') && alts.includes('ja=/ja/skins/'), 'hreflang links follow in-app navigation', alts.join(' '));
    await page.click('.site-footer .footer-col a[href$="guides/make-a-skin/"]');
    await page.waitForSelector('.guide-page h1');
    check(page.url() === `${base}de/guides/make-a-skin/` && (await page.evaluate(() => window.__stay)) === 1, 'German footer guide link stays German', page.url());
    check((await page.title()).includes('Skin') && (await page.title()) !== 'How to Make a Custom Minecraft Skin (Java & Bedrock)', 'title is German', await page.title());
    // language switcher: same page in Spanish, then English, without reloads
    await page.click('.site-footer .lang-switch a[hreflang="es"]');
    await page.waitForFunction(() => document.documentElement.lang === 'es' && document.querySelector('.guide-page h1'));
    check(page.url() === `${base}es/guides/make-a-skin/` && (await page.evaluate(() => window.__stay)) === 1, 'switcher -> /es/ version of the same guide', page.url());
    check((await page.locator('.mainnav a[data-tool="help"]').innerText()).trim() === 'Ayuda', 'top bar switched to Spanish');
    await page.click('.site-footer .lang-switch a[hreflang="en"]');
    await page.waitForFunction(() => document.documentElement.lang === 'en' && document.querySelector('.guide-page h1'));
    check(page.url() === `${base}guides/make-a-skin/` && (await page.locator('.mainnav a[data-tool="help"]').innerText()).trim() === 'Help', 'switcher -> English guide, top bar English', page.url());
    await page.goBack();
    await page.waitForFunction(() => document.documentElement.lang === 'es');
    check(page.url() === `${base}es/guides/make-a-skin/`, 'back returns to the Spanish guide', page.url());
    // help section links keep the language folder
    await page.goto(`${base}ja/help/`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.help .help-section');
    await page.click('.help-quick-card[data-section="iris"]');
    await page.waitForTimeout(400);
    check(page.url() === `${base}ja/help/#iris`, 'Japanese help section link keeps /ja/', page.url());
    // the menu drawer offers the languages too (phone width)
    await page.setViewportSize({ width: 390, height: 800 });
    await page.click('.menu-btn');
    await page.waitForSelector('.nav-drawer .drawer-langs a[hreflang="pt-BR"]');
    await page.click('.nav-drawer .drawer-langs a[hreflang="pt-BR"]');
    await page.waitForFunction(() => document.documentElement.lang === 'pt-BR' && document.querySelector('.help .help-section'));
    check(page.url() === `${base}pt-br/help/`, 'drawer language link -> /pt-br/help/', page.url());
    // Japanese text falls back to a Japanese font
    await page.goto(`${base}ja/`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.home .hero-title');
    const font = await page.evaluate(() => getComputedStyle(document.body).fontFamily);
    check(/Texel/.test(font) && /Hiragino Sans|Noto Sans JP/.test(font), 'Japanese pages fall back to Japanese fonts', font);
    // Russian: Cyrillic is in the pixel font's extension files, which Russian pages preload
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(`${base}ru/`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.home .hero-title');
    const preloads = await page.$$eval('link[rel="preload"][as="font"]', (ls) => ls.map((l) => new URL(l.href).pathname.split('/').pop()));
    check(['texel-regular-ext.woff2', 'texel-bold-ext.woff2'].every((f) => preloads.includes(f)), 'Russian pages preload the Cyrillic font files', preloads.join(' '));
    const cyrillic = await page.evaluate(async () => {
      await document.fonts.ready;
      return document.fonts.check('16px Texel', 'Ж') && document.fonts.check('bold 16px Texel', 'Ж');
    });
    check(cyrillic, 'Cyrillic regular and bold come from the pixel font');
    // Polish: ą ć ę ł ń ś ź ż are in the same extension files (ó is in the Latin file)
    await page.goto(`${base}pl/`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.home .hero-title');
    const plPreloads = await page.$$eval('link[rel="preload"][as="font"]', (ls) => ls.map((l) => new URL(l.href).pathname.split('/').pop()));
    check(['texel-regular-ext.woff2', 'texel-bold-ext.woff2'].every((f) => plPreloads.includes(f)), 'Polish pages preload the font files with ą ę ł ż', plPreloads.join(' '));
    const polish = await page.evaluate(async () => {
      await document.fonts.ready;
      return [...'ąćęłńóśźżĄĆĘŁŃÓŚŹŻ'].every((c) => document.fonts.check('16px Texel', c) && document.fonts.check('bold 16px Texel', c));
    });
    check(polish, 'Polish letters, regular and bold, come from the pixel font');
    // the language switcher fits every language on a phone, in the footer and the menu drawer
    await page.setViewportSize({ width: 390, height: 800 });
    await page.waitForTimeout(300);
    const fit = await page.evaluate(() => {
      const sw = document.querySelector('.site-footer .lang-switch');
      return { page: document.documentElement.scrollWidth, sw: sw ? sw.scrollWidth - sw.clientWidth : -1, links: document.querySelectorAll('.site-footer .lang-switch a').length };
    });
    check(fit.page <= 390 && fit.sw === 0 && fit.links === LANGS.length + 1, `${LANGS.length + 1} languages fit the footer switcher at 390 px`, JSON.stringify(fit));
    await page.click('.menu-btn');
    await page.waitForSelector('.nav-drawer .drawer-langs a[hreflang="ru"]');
    const drawer = await page.evaluate(() => {
      const d = document.querySelector('.nav-drawer .drawer-langs');
      const r = d.getBoundingClientRect();
      const out = [...d.querySelectorAll('a')].filter((a) => {
        const b = a.getBoundingClientRect();
        return b.left < r.left - 1 || b.right > r.right + 1;
      }).length;
      return { links: d.querySelectorAll('a').length, out, overflow: d.scrollWidth - d.clientWidth };
    });
    check(drawer.links === LANGS.length + 1 && drawer.out === 0 && drawer.overflow <= 0, `${LANGS.length + 1} languages fit the menu drawer at 390 px`, JSON.stringify(drawer));
    await page.keyboard.press('Escape');
    // switching to Russian inside the app keeps the page and loads the Cyrillic font
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(`${base}guides/make-a-skin/`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.guide-page h1');
    await page.evaluate(() => (window.__stay = 1));
    await page.click('.site-footer .lang-switch a[hreflang="ru"]');
    await page.waitForFunction(() => document.documentElement.lang === 'ru' && document.querySelector('.guide-page h1'));
    check(page.url() === `${base}ru/guides/make-a-skin/` && (await page.evaluate(() => window.__stay)) === 1 && (await page.locator('.mainnav a[data-tool="help"]').innerText()).trim() === 'Помощь', 'switcher -> Russian guide without a reload', page.url());
    // the app waits for the font up to a second, then lets the text swap to it when it arrives
    const fontReady = await page.waitForFunction(() => document.fonts.check('bold 16px Texel', 'Ж'), null, { timeout: 5000 }).then(() => true, () => false);
    check(fontReady, 'Cyrillic font is ready after switching to Russian in the app');
    // French: accents and œ are in the pixel font's Latin file (preloaded on every page), so French
    // text never waits for the extension file; French pages preload nothing more
    await page.goto(`${base}fr/all/`, { waitUntil: 'load' });
    await page.waitForSelector('.all-page h1');
    const french = await page.evaluate(async () => {
      await document.fonts.ready;
      const core = [...document.fonts].filter((f) => /Texel/.test(f.family) && /^U\+0+-F+\b/i.test(f.unicodeRange.trim()));
      return {
        preloads: [...document.querySelectorAll('link[rel="preload"][as="font"]')].map((l) => l.href.split('/').pop()),
        core: core.map((f) => `${f.weight} ${f.status} ${f.unicodeRange}`),
        oe: document.body.innerText.includes('œ'),
        glyphs: document.fonts.check('16px Texel', 'éèêàçœŒ«»') && document.fonts.check('bold 16px Texel', 'éèêàçœŒ«»'),
      };
    });
    check(
      french.oe && french.glyphs && french.core.length === 2 && french.core.every((r) => / loaded /.test(r) && /U\+152-153/i.test(r)) && !french.preloads.some((f) => /-ext/.test(f)),
      'French accents and œ come from the Latin pixel font file',
      JSON.stringify(french),
    );
    check(errors.length === 0, 'no console errors while switching languages', errors.join('\n'));
    await ctx.close();
  }

  // ---- Language folders in front of pages that have no translation, and app pages
  {
    const { ctx, page, errors } = await newPage(true);
    // A guide without a German version (when there is one) opens in English; a translated one in German.
    const slugs = readdirSync(join(dist, 'guides'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
    const untranslated = slugs.find((s) => !existsSync(join(dist, 'de', 'guides', s, 'index.html')));
    if (untranslated) {
      await page.goto(`${base}de/guides/${untranslated}/`, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('.guide-page h1', { timeout: 20000 });
      check(page.url() === `${base}guides/${untranslated}/` && (await page.evaluate(() => document.documentElement.lang)) === 'en', 'an untranslated guide under /de/ opens the English page', page.url());
    }
    await page.goto(`${base}de/guides/make-a-bedrock-skin-pack/`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.guide-page h1', { timeout: 20000 });
    check(page.url() === `${base}de/guides/make-a-bedrock-skin-pack/` && (await page.evaluate(() => document.documentElement.lang)) === 'de', 'a translated guide under /de/ stays German', page.url());
    const res = await page.goto(`${base}es/no-existe/`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.fallback-page .empty-state', { timeout: 20000 });
    const nf = await page.locator('.fallback-page .empty-state').innerText();
    check(res.status() === 404 && /página/i.test(nf) && (await page.evaluate(() => document.documentElement.lang)) === 'es', 'unknown path under /es/ shows the Spanish not-found page', nf);
    await page.goto(`${base}ja/shaders/not-a-real-project`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.view-shaders .empty-state', { timeout: 20000 });
    const robots = await page.getAttribute('meta[name="robots"]', 'content');
    check(page.url() === `${base}ja/shaders/not-a-real-project` && robots?.startsWith('noindex') && (await page.locator('.mainnav a[data-tool="help"]').innerText()).trim() === 'ヘルプ', 'project link under /ja/ boots, noindex, Japanese chrome', page.url());
    check(errors.length === 0, 'no console errors on language-folder fallbacks', errors.join('\n'));
    await ctx.close();
  }

  // ---- In-app navigation: clean URLs, no reloads, back/forward
  {
    const { ctx, page, errors } = await newPage(true);
    await page.goto(base, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.home .tool-card');
    await page.evaluate(() => (window.__stay = 1));
    await page.click('.mainnav a[data-tool="skins"]');
    await page.waitForSelector('[data-tool-intro="skins"].is-below');
    check(page.url() === `${base}skins/` && (await page.evaluate(() => window.__stay)) === 1, 'nav link -> /skins/ without a reload', page.url());
    check((await page.getAttribute('link[rel="canonical"]', 'href'))?.endsWith('/skins/'), 'canonical follows in-app navigation');
    await page.click('.site-footer a[href$="guides/make-a-skin/"]');
    await page.waitForSelector('.guide-page h1');
    check(page.url() === `${base}guides/make-a-skin/` && (await page.evaluate(() => window.__stay)) === 1, 'footer guide link without a reload', page.url());
    check((await page.title()).includes('Skin'), 'title updated', await page.title());
    await page.goBack();
    await page.waitForSelector('[data-tool-intro="skins"].is-below');
    check(page.url() === `${base}skins/`, 'back returns to /skins/', page.url());
    await page.goBack();
    await page.waitForSelector('.home .hero-title');
    check(page.url() === base, 'back again returns home', page.url());
    await page.goForward();
    await page.waitForSelector('[data-tool-intro="skins"].is-below');
    check(page.url() === `${base}skins/` && (await page.evaluate(() => window.__stay)) === 1, 'forward works without reloads', page.url());
    // help deep link to a section keeps the fragment
    await page.click('.mainnav a[data-tool="help"]');
    await page.waitForSelector('.help .help-section');
    await page.click('.help-quick-card[data-section="iris"]');
    await page.waitForTimeout(400);
    check(page.url() === `${base}help/#iris`, 'help section links update the fragment', page.url());
    check(errors.length === 0, 'no console errors while navigating', errors.join('\n'));
    await ctx.close();
  }

  // ---- Help sections are fragments (/help/#faq): one help page per language for search engines
  {
    // The section's own id is the fragment, so the static page lands on it before any script runs.
    const top = (page, id) => page.evaluate((id) => {
      const el = document.getElementById(id);
      return el ? Math.round(el.getBoundingClientRect().top) : null;
    }, id);
    const atTop = (t) => t !== null && t >= 40 && t <= 140;
    const tocCurrent = (page) => page.evaluate(() => document.querySelector('.help-toc .toc-link[aria-current="true"]')?.getAttribute('data-section'));
    const inView = (page, id) => page.evaluate((id) => {
      const r = document.getElementById(id)?.getBoundingClientRect();
      return !!r && r.top >= 60 && r.top < innerHeight - 40;
    }, id);
    {
      const { ctx, page } = await newPage(false);
      for (const [path, id] of [['help/#faq', 'faq'], ['de/help/#iris', 'iris'], ['ja/help/#backup', 'backup']]) {
        await page.goto(base + path, { waitUntil: 'load' });
        const t = await top(page, id);
        check(atTop(t), `no-JS ${path} lands on the section under the top bar`, `top ${t}`);
      }
      await ctx.close();
    }
    const { ctx, page, errors } = await newPage(true);
    // Fresh loads of prerendered pages, then the app takes over
    await page.goto(`${base}help/#faq`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => document.querySelector('.help-toc .toc-link[aria-current="true"]')?.getAttribute('data-section') === 'faq');
    await page.waitForTimeout(300);
    let t = await top(page, 'faq');
    check(atTop(t) && page.url() === `${base}help/#faq`, '/help/#faq opens on the FAQ and keeps the fragment', `top ${t} ${page.url()}`);
    const dupes = await page.evaluate(() => {
      const ids = [...document.querySelectorAll('[id]')].map((e) => e.id);
      return ids.filter((id, i) => ids.indexOf(id) !== i);
    });
    check(dupes.length === 0, 'help page ids are unique', dupes.join(' '));
    await page.goto(`${base}de/help/#iris`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => document.documentElement.lang === 'de' && document.querySelector('.help-toc .toc-link[aria-current="true"]')?.getAttribute('data-section') === 'iris');
    await page.waitForTimeout(300);
    t = await top(page, 'iris');
    check(atTop(t) && page.url() === `${base}de/help/#iris`, '/de/help/#iris opens the German Iris section', `top ${t} ${page.url()}`);
    await page.goto(`${base}help/#offline`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => document.getElementById('offline')?.open && document.querySelector('.help-toc .toc-link[aria-current="true"]')?.getAttribute('data-section') === 'faq');
    await page.waitForTimeout(300);
    check((await inView(page, 'offline')) && page.url() === `${base}help/#offline`, '/help/#offline opens that answer', page.url());
    // Old ?s= links (already in search results and bookmarks) open the section and become #
    await page.goto(`${base}help/?s=sounds`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => location.hash === '#sounds');
    await page.waitForTimeout(300);
    const sounds = await page.evaluate(() => ({ open: document.getElementById('sounds')?.open, canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') }));
    check(page.url() === `${base}help/#sounds` && sounds.open && (await inView(page, 'sounds')), 'old /help/?s=sounds opens Sounds and ends at /help/#sounds', `${page.url()} ${JSON.stringify(sounds)}`);
    check(sounds.canonical?.endsWith('/help/'), 'canonical stays /help/', sounds.canonical);
    await page.goto(`${base}de/help/?s=java-skins`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => location.hash === '#java-skins');
    await page.waitForTimeout(300);
    t = await top(page, 'java-skins');
    check(page.url() === `${base}de/help/#java-skins` && atTop(t), 'old /de/help/?s=java-skins opens the section at /de/help/#java-skins', `top ${t} ${page.url()}`);
    const before = await page.evaluate(() => history.length);
    await page.goto(`${base}help/?s=iris&ref=x`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => location.hash === '#iris');
    check(page.url() === `${base}help/?ref=x#iris` && (await page.evaluate(() => history.length)) === before + 1, 'old link: other query parameters stay, the URL is replaced (no extra history entry)', page.url());
    // The footer FAQ link from another page, in the app; then back and forward
    await page.goto(`${base}guides/`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.guides-index .guide-card');
    await page.evaluate(() => (window.__stay = 1));
    await page.click('.site-footer a[href$="help/#faq"]');
    await page.waitForFunction(() => document.querySelector('.help-toc .toc-link[aria-current="true"]')?.getAttribute('data-section') === 'faq');
    await page.waitForTimeout(300);
    t = await top(page, 'faq');
    check(page.url() === `${base}help/#faq` && atTop(t) && (await page.evaluate(() => window.__stay)) === 1, 'footer FAQ link opens /help/#faq in the app without a reload', `top ${t} ${page.url()}`);
    await page.click('.help-toc .toc-link[data-section="java-skins"]');
    await page.waitForTimeout(400);
    t = await top(page, 'java-skins');
    check(page.url() === `${base}help/#java-skins` && atTop(t) && (await tocCurrent(page)) === 'java-skins', 'table of contents link -> #java-skins', `top ${t} ${page.url()}`);
    await page.goBack();
    await page.waitForSelector('.guides-index .guide-card');
    check(page.url() === `${base}guides/` && (await page.evaluate(() => window.__stay)) === 1, 'back returns to the guides', page.url());
    await page.goForward();
    await page.waitForSelector('.help .help-section');
    await page.waitForTimeout(400);
    t = await top(page, 'java-skins');
    check(page.url() === `${base}help/#java-skins` && atTop(t) && (await page.evaluate(() => window.__stay)) === 1, 'forward returns to the section that was open', `top ${t} ${page.url()}`);
    // An edited fragment on the open page
    await page.evaluate(() => (location.hash = '#bedrock-packs'));
    await page.waitForTimeout(400);
    t = await top(page, 'bedrock-packs');
    check(atTop(t) && (await tocCurrent(page)) === 'bedrock-packs', 'a new fragment typed on the help page scrolls to it', `top ${t}`);
    await page.goBack();
    await page.waitForTimeout(400);
    t = await top(page, 'java-skins');
    check(page.url() === `${base}help/#java-skins` && atTop(t), 'back to the previous fragment', `top ${t} ${page.url()}`);
    // A link inside an answer to another section of the page
    await page.goto(`${base}help/#storage`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => document.getElementById('storage')?.open);
    await page.evaluate(() => (window.__stay = 1));
    await page.click('#storage a[href$="help/#backup"]');
    await page.waitForTimeout(400);
    t = await top(page, 'backup');
    check(page.url() === `${base}help/#backup` && atTop(t) && (await page.evaluate(() => window.__stay)) === 1, 'an answer\'s link to #backup scrolls within the page', `top ${t} ${page.url()}`);
    check(errors.length === 0, 'no console errors on help fragments', errors.join('\n'));
    await ctx.close();
  }

  // ---- Private deep links (404.html fallback) and old hash links
  {
    const { ctx, page, errors } = await newPage(true);
    const res = await page.goto(`${base}shaders/not-a-real-project`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.view-shaders .empty-state', { timeout: 20000 });
    const robots = await page.getAttribute('meta[name="robots"]', 'content');
    check(res.status() === 404 && robots?.startsWith('noindex'), 'project deep link boots the app from 404.html and is noindex', `status ${res.status()} robots ${robots}`);
    check(page.url() === `${base}shaders/not-a-real-project`, 'deep link URL is kept', page.url());
    check(!(await page.$('link[rel="canonical"]')), 'no canonical on private pages');

    await page.goto(`${base}#/textures`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('[data-tool-intro="textures"].is-below');
    check(page.url() === `${base}textures/`, 'old #/textures link redirects to /textures/', page.url());
    await page.goto(`${base}#/help?s=faq`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.help .help-section');
    await page.waitForFunction(() => location.hash === '#faq');
    check(page.url() === `${base}help/#faq`, 'old #/help?s=faq link keeps the section (as #faq)', page.url());
    await page.goto(`${base}textures/#/skins`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('[data-tool-intro="skins"].is-below');
    check(page.url() === `${base}skins/`, 'a hash route on another page wins', page.url());
    // an old-style link inside the app is handled without a reload
    await page.evaluate(() => {
      window.__stay = 1;
      const a = Object.assign(document.createElement('a'), { href: '#/help', textContent: 'old link', id: 'old-link' });
      document.querySelector('main')?.prepend(a);
    });
    await page.click('#old-link');
    await page.waitForSelector('.help .help-section');
    check(page.url() === `${base}help/` && (await page.evaluate(() => window.__stay)) === 1, 'in-app #/ links navigate without a reload', page.url());
    await page.goto(`${base}kit/`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(800);
    check((await page.getAttribute('meta[name="robots"]', 'content'))?.startsWith('noindex'), 'UI kit is reachable and noindex');
    check(errors.length === 0, 'no console errors on deep and legacy links', errors.join('\n'));
    await ctx.close();
  }

  // ---- Files next to the pages
  {
    const { ctx, page } = await newPage(true);
    for (const f of ['sitemap.xml', 'robots.txt', 'llms.txt', 'llms-full.txt', 'site.webmanifest', 'icons/icon-512.png', 'apple-touch-icon.png', 'og-image.png', 'screenshots/textures.jpg']) {
      const r = await page.request.get(server.url + f);
      check(r.status() === 200, `${f} is served`);
    }
    const sitemap = await (await page.request.get(server.url + 'sitemap.xml')).text();
    check(/xmlns:xhtml=/.test(sitemap) && sitemap.includes('hreflang="pt-BR"') && sitemap.includes('hreflang="ru"') && sitemap.includes('hreflang="fr"') && sitemap.includes('hreflang="pl"') && sitemap.includes('/ja/guides/make-a-skin/') && sitemap.includes('/ru/guides/make-a-skin/'), 'sitemap lists translations with xhtml:link alternates');
    await ctx.close();
  }
} finally {
  await browser.close();
  await server.close();
  if (tmp) rmSync(tmp, { recursive: true, force: true });
}
console.log(failed ? `FAILED (${failed})` : 'ALL PASS');
process.exit(failed ? 1 : 0);
