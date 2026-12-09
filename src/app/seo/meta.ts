// Titles and descriptions of every public (indexable) page, in English and in every language a page
// has been translated into. Kept free of DOM and content imports so the router, the runtime head
// updater and the build-time prerender can all share it.
//
// The English text is here; a translation's text (src/i18n/<lang>/meta.ts) is registered when its
// language is loaded (src/i18n/locale-text.ts: the app loads only the language it shows, the build
// and the unit tests all of them). Which pages exist in which language is known without the text
// (UNTRANSLATED below), so links, the language switcher and hreflang work for every language.

import { SITE_NAME } from '../site';
import { F, LATEST } from '../content/facts';
import { DEFAULT_LOCALE, LOCALES, TRANSLATED_LOCALES, prefixPath, splitLocale, type Locale, type TranslatedLocale } from '../../i18n/locales';

export type PageKind = 'home' | 'tool' | 'help' | 'about' | 'privacy' | 'all' | 'guides' | 'guide';
export type PageTool = 'home' | 'textures' | 'convert' | 'merge' | 'doctor' | 'totem' | 'fonts' | 'skins' | 'shaders' | 'help' | 'all';

export interface PageMeta {
  /** Page path without trailing slash, including the language folder ('/', '/textures', '/de/guides/make-a-skin') */
  path: string;
  /** Language of the page (English when left out) */
  locale?: Locale;
  /** Route path without the language folder ('/de/textures' -> '/textures'); same as path when left out */
  route?: string;
  kind: PageKind;
  /** Nav section the page belongs to (sets the accent colour and active link) */
  tool: PageTool;
  /** <title>, at most 60 characters */
  title: string;
  /** Meta description, at most 155 characters */
  description: string;
  /** Short name for breadcrumbs and link lists */
  label: string;
}

export interface GuideMeta extends PageMeta {
  kind: 'guide';
  slug: string;
  /** Page heading */
  h1: string;
  /** One short line for guide cards */
  blurb: string;
  /** Icon name for guide cards (pixelarticons) */
  icon: string;
  accent: 'accent-green' | 'accent-blue' | 'accent-purple' | 'accent-gold';
}

export const HOME_META: PageMeta = {
  path: '/',
  kind: 'home',
  tool: 'home',
  title: 'Minecraft Texture Pack Maker & Creator: Free, Java & Bedrock',
  description:
    `Make a Minecraft texture pack in minutes: repaint blocks on their 3D models, apply one-click styles, export a .zip or .mcpack. Free, no sign-up, Java ${LATEST}.`,
  label: 'Home',
};

export const TOOL_META: Record<'textures' | 'painting' | 'gui' | 'disc' | 'glint' | 'converter' | 'merge' | 'doctor' | 'totem' | 'fonts' | 'skins' | 'skinpack' | 'cape' | 'shaders', PageMeta> = {
  textures: {
    path: '/textures',
    kind: 'tool',
    tool: 'textures',
    title: 'Texture Pack Editor & Resource Pack Creator (Java, Bedrock)',
    description:
      'Edit any Minecraft texture: repaint blocks, items and mobs on their 3D models, upload PNGs or restyle the game in one click, then export a .zip or .mcpack.',
    label: 'Texture packs',
  },
  painting: {
    path: '/painting-maker',
    kind: 'tool',
    tool: 'textures',
    title: 'Minecraft Custom Painting Maker — Your Pictures as Paintings',
    description:
      'Turn any picture into a Minecraft painting: pick a painting, upload your image (resized to fit) or paint it, then download a Java .zip or Bedrock .mcpack.',
    label: 'Painting maker',
  },
  gui: {
    path: '/gui-maker',
    kind: 'tool',
    tool: 'textures',
    title: 'Minecraft GUI & HUD Maker — Custom Hotbar, Hearts & Menus',
    description:
      'Make a custom Minecraft GUI pack: repaint the hotbar, hearts, hunger, crosshair, inventory and buttons with a live in-game preview. Java and Bedrock.',
    label: 'GUI maker',
  },
  disc: {
    path: '/music-disc-maker',
    kind: 'tool',
    tool: 'textures',
    title: 'Custom Music Disc Maker — Put Your Own Song in Minecraft',
    description:
      'Replace a Minecraft music disc with your own song: upload an MP3, WAV or OGG or record one, trim it, repaint the disc and download a Java or Bedrock pack.',
    label: 'Music disc maker',
  },
  glint: {
    path: '/enchantment-glint-maker',
    kind: 'tool',
    tool: 'textures',
    title: 'Custom Enchantment Glint Maker — Minecraft Java & Bedrock',
    description:
      'Change the colour of Minecraft’s enchantment glint: recolour or repaint the shimmer on items and armour with a moving preview, then download the pack.',
    label: 'Enchantment glint maker',
  },
  converter: {
    path: '/texture-pack-converter',
    kind: 'tool',
    tool: 'convert',
    title: 'Minecraft Texture Pack Converter — Java to Bedrock & Back',
    description:
      'Convert a Minecraft texture pack from Java to Bedrock, Bedrock to Java or between Java versions, or turn PNGs into an .mcpack. Free, in your browser.',
    label: 'Texture pack converter',
  },
  merge: {
    path: '/merge-texture-packs',
    kind: 'tool',
    tool: 'merge',
    title: 'Merge Minecraft Texture Packs Online — Java & Bedrock',
    description:
      'Combine several Minecraft texture packs into one .zip or .mcpack. Put them in order and the top pack wins, as in the game. Free, in your browser.',
    label: 'Merge texture packs',
  },
  doctor: {
    path: '/pack-doctor',
    kind: 'tool',
    tool: 'doctor',
    title: 'Fix a Broken Minecraft Texture Pack — Free Pack Doctor',
    description:
      'Texture pack not working? Pack Doctor checks your Java or Bedrock pack, explains each problem and fixes it in one click, then gives you the fixed pack.',
    label: 'Pack Doctor',
  },
  totem: {
    path: '/totem-maker',
    kind: 'tool',
    tool: 'totem',
    title: 'Custom Totem of Undying Maker — Minecraft Java & Bedrock',
    description:
      'Turn any Minecraft skin into a custom Totem of Undying: upload a PNG or type a username, pick a style, then download a Java .zip or Bedrock .mcpack. Free.',
    label: 'Totem maker',
  },
  fonts: {
    path: '/font-maker',
    kind: 'tool',
    tool: 'fonts',
    title: 'Minecraft Font Maker — Custom Font Resource Pack, Free',
    description:
      'Make a custom Minecraft font: draw pixel letters or convert a TTF/OTF font, preview chat, signs and books, then download a Java .zip or Bedrock .mcpack.',
    label: 'Font maker',
  },
  skins: {
    path: '/skins',
    kind: 'tool',
    tool: 'skins',
    // One skin. Searches for skin packs belong to /skin-pack-maker, which this page links prominently.
    title: 'Minecraft Skin Editor — Make Your Own Skin in 2D & 3D',
    description:
      'Make a custom Minecraft skin online: paint the 64×64 or HD template in 2D or on the 3D model, pick classic or slim arms, get a PNG for Java or Bedrock.',
    label: 'Skins',
  },
  skinpack: {
    path: '/skin-pack-maker',
    kind: 'tool',
    tool: 'skins',
    // The page for "skin pack maker" / "custom skin pack maker" searches.
    title: 'Minecraft Custom Skin Pack Maker — Free Bedrock .mcpack',
    description:
      'Free custom skin pack maker: paint or upload as many skins as you like, mix classic and slim arms and get one Bedrock .mcpack that opens in Minecraft.',
    label: 'Skin pack maker',
  },
  cape: {
    path: '/cape-maker',
    kind: 'tool',
    tool: 'skins',
    title: 'Minecraft Cape Maker — Design a Custom Cape & Elytra',
    description:
      'Paint a custom Minecraft cape and elytra on the 64×32 template with a live 3D preview, then download the PNG or an elytra texture pack. Free, no sign-up.',
    label: 'Cape maker',
  },
  shaders: {
    path: '/shaders',
    kind: 'tool',
    tool: 'shaders',
    title: 'Minecraft Shader Maker — Iris, OptiFine & No-Mod Shaders',
    description:
      'Build Iris or OptiFine shader packs, no-mod vanilla shaders for Java, or Bedrock Vibrant Visuals packs, with presets, sliders and a live 3D preview.',
    label: 'Shaders',
  },
};

export const HELP_META: PageMeta = {
  path: '/help',
  kind: 'help',
  tool: 'help',
  // Promises the specific answers (the folder on each device, turning a pack on, skins, shaders) without giving them away.
  title: 'How to Install Texture Packs, Skins & Shaders on Any Device',
  description:
    'The exact resourcepacks folder on Windows, Mac, Android, iPhone and consoles, how to turn a pack on, change your skin and add shaders, plus quick fixes.',
  label: 'Help',
};

export const ABOUT_META: PageMeta = {
  path: '/about',
  kind: 'about',
  tool: 'help',
  title: 'About Texture Pack Maker — Free, Open-Source Minecraft Tools',
  description:
    'Who makes Texture Pack Maker, what sets it apart (every Java version since 1.6.1, Bedrock, a converter, open source) and how it keeps your work private.',
  label: 'About',
};

export const PRIVACY_META: PageMeta = {
  path: '/privacy',
  kind: 'privacy',
  tool: 'help',
  title: 'Privacy Policy — Texture Pack Maker',
  description:
    'Texture Pack Maker has no accounts, ads or tracking. Your packs, skins and shaders stay on your device and nothing you make is uploaded.',
  label: 'Privacy',
};

export const ALL_META: PageMeta = {
  path: '/all',
  kind: 'all',
  tool: 'all',
  title: 'All Minecraft Pack, Skin & Shader Tools — Texture Pack Maker',
  description:
    'Every free tool, feature and guide on Texture Pack Maker in one place: texture packs, 3D models, sounds, skins, skin packs, shaders and more.',
  label: 'Everything',
};

export const GUIDES_META: PageMeta = {
  path: '/guides',
  kind: 'guides',
  tool: 'help',
  title: `Minecraft Pack, Skin & Shader Guides — ${SITE_NAME}`,
  description:
    `Step-by-step guides to making and installing Minecraft texture packs, skins and shaders, plus every Java resource pack format from 1.6.1 to ${LATEST}.`,
  label: 'Guides',
};

const guide = (g: Omit<GuideMeta, 'kind' | 'tool' | 'path'>): GuideMeta => ({ ...g, kind: 'guide', tool: 'help', path: `/guides/${g.slug}` });

export const GUIDES: GuideMeta[] = [
  guide({
    slug: 'make-a-texture-pack',
    blurb: 'Pick a version, repaint textures and export a pack Minecraft loads.',
    title: 'How to Make a Minecraft Texture Pack (Java & Bedrock)',
    h1: 'How to make a Minecraft texture pack',
    description:
      'Make your own Minecraft texture pack for free: pick a version, repaint textures, export a .zip with pack.mcmeta (Java) or .mcpack (Bedrock), then install.',
    label: 'Make a texture pack',
    icon: 'image',
    accent: 'accent-green',
  }),
  guide({
    slug: 'make-3d-items-texture-pack',
    blurb: 'Turn flat items into 3D models and change block shapes, file by file.',
    title: 'How to Make 3D Items in a Minecraft Texture Pack (Java)',
    h1: 'How to make 3D items and custom models in a Minecraft texture pack',
    description:
      'Turn flat Minecraft items into 3D models and change block shapes in a Java resource pack: model JSON, 1.21.4+ item definitions, hand poses and fixes.',
    label: 'Make 3D items',
    icon: 'shapes',
    accent: 'accent-green',
  }),
  guide({
    slug: 'make-a-pvp-texture-pack',
    blurb: 'Low fire, clear glass, smaller swords, a crosshair and FPS textures.',
    title: 'How to Make a PvP Texture Pack (Java & Bedrock)',
    h1: 'How to make a PvP texture pack for Minecraft',
    description:
      `Make a Minecraft PvP texture pack for free: low fire, clear glass, smaller swords, a custom crosshair and 8× FPS textures, with files for 1.8.9 to ${LATEST}.`,
    label: 'Make a PvP pack',
    icon: 'sword',
    accent: 'accent-green',
  }),
  guide({
    slug: 'make-a-pbr-texture-pack',
    blurb: 'Shine, metal, glow and bumps for Vibrant Visuals and labPBR shaders.',
    title: 'How to Make a PBR Texture Pack for Vibrant Visuals & Shaders',
    h1: 'How to make a PBR texture pack for Vibrant Visuals and shaders',
    description:
      'Make a free Minecraft PBR pack: shine, metal, glow and bumps as Bedrock Vibrant Visuals texture sets and Java labPBR maps for Iris and OptiFine.',
    label: 'Make a PBR pack',
    icon: 'diamond-gem',
    accent: 'accent-green',
  }),
  guide({
    slug: 'rename-items-texture-pack',
    blurb: 'Give a renamed item its own texture, like a sword named “Excalibur”.',
    // Searchers want custom textures for anvil-renamed items, most of all without OptiFine: the title
    // promises that, the description names the versions and the file without giving it away.
    title: 'Custom Textures for Renamed Items in Minecraft, No OptiFine',
    h1: 'Rename items to change their texture',
    description:
      `Give a renamed sword or totem its own look: the item definition that needs no mods on Java 1.21.5 to ${LATEST}, CIT for older versions, and a free maker.`,
    label: 'Rename items',
    icon: 'label',
    accent: 'accent-green',
  }),
  guide({
    slug: 'make-animated-textures',
    blurb: 'Animate any block or item: frames, ticks, GIFs, .mcmeta files and flipbooks.',
    title: 'How to Make Animated Textures in Minecraft (Java & Bedrock)',
    h1: 'Make animated textures',
    description:
      'Animate any Minecraft block or item for free in your browser: frames, timing in ticks, GIF import, Java .png.mcmeta files and Bedrock flipbooks.',
    label: 'Animated textures',
    icon: 'play',
    accent: 'accent-green',
  }),
  guide({
    slug: 'make-a-custom-totem',
    blurb: 'Turn any skin into a Totem of Undying, or give each named totem its own look.',
    title: 'How to Make a Custom Totem of Undying (Java & Bedrock)',
    h1: 'How to make a custom Totem of Undying',
    description:
      'Turn any Minecraft skin into a custom Totem of Undying for Java or Bedrock: the file it replaces, totems with their own names, installing it and fixes.',
    label: 'Make a custom totem',
    icon: 'human-arms-up',
    accent: 'accent-gold',
  }),
  guide({
    slug: 'install-resource-packs',
    blurb: 'Java resource packs, Bedrock .mcpack files and shader packs, plus fixes.',
    title: 'How to Install a Minecraft Texture Pack (Java & Bedrock)',
    h1: 'How to install Minecraft texture packs, shaders and .mcpack files',
    description:
      'Install a resource pack on Java, import a Bedrock .mcpack on PC or phone, add a shader pack with Iris or OptiFine, and fix packs that do not show up.',
    label: 'Install packs and shaders',
    icon: 'download',
    accent: 'accent-green',
  }),
  guide({
    slug: 'texture-pack-not-working',
    blurb: 'Missing packs, version warnings, purple-and-black blocks and other fixes.',
    // Searchers paste the game's message word for word: the description quotes the most searched one
    // and promises the meaning, the fix and Pack Doctor (as the Spanish page does).
    title: 'Minecraft Texture Pack Not Working? The Fix for Every Error',
    h1: 'Minecraft texture pack not working? How to fix every error',
    description:
      'Seeing “Made for an older version of Minecraft” or purple-and-black blocks? What each error means, the fix in minutes and a tool that repairs your pack.',
    label: 'Pack not working? Fixes',
    icon: 'warning-diamond',
    accent: 'accent-gold',
  }),
  guide({
    slug: 'minecraft-pack-format-versions',
    blurb: `Every Java pack format from 1.6.1 to ${LATEST}, and a pack.mcmeta maker.`,
    // Searchers type "26.4 pack format" / "pack.mcmeta 26.4". The number alone no longer makes a
    // working file, and a snippet that gives it away gets no click: the title and description offer
    // the generator on the page (a copyable pack.mcmeta for any version or range) instead.
    title: `Minecraft ${LATEST} Pack Format & pack.mcmeta Generator`,
    h1: `Minecraft pack format for every Java version (${LATEST} uses ${F(LATEST)})`,
    description:
      `Pick a version or a range and copy a pack.mcmeta that loads with no “made for an older version” warning, 1.6.1 to ${LATEST}, plus every pack format.`,
    label: 'Pack format versions',
    icon: 'bulletlist',
    accent: 'accent-gold',
  }),
  guide({
    slug: 'minecraft-26-4-texture-pack-changes',
    blurb: 'Pack format 104, the new textures, and the files that break in a 26.3 pack.',
    title: 'Minecraft 26.4 Texture Pack Changes: What to Update',
    h1: 'What’s new for texture packs in Minecraft 26.4',
    description:
      'Minecraft 26.4 uses pack format 104 and adds 54 textures. What to paint, which GUI sprites and models break, and how to update your pack for free.',
    label: 'Texture packs in 26.4',
    icon: 'snowflake',
    accent: 'accent-gold',
  }),
  guide({
    slug: 'make-a-skin',
    blurb: 'Paint the 64×64 or HD 128×128 template for Java or a Bedrock skin pack.',
    title: 'How to Make a Custom Minecraft Skin (Java & Bedrock)',
    h1: 'How to make a custom Minecraft skin',
    description:
      'Step by step in a free online skin editor: classic or slim arms, the 64×64 or HD template painted in 3D, the outer layer, then wear it on Java or Bedrock.',
    label: 'Make a skin',
    icon: 'human',
    accent: 'accent-blue',
  }),
  guide({
    slug: 'make-a-bedrock-skin-pack',
    blurb: 'Bundle your skins into one .mcpack and wear them in the Dressing Room.',
    title: 'How to Make a Minecraft Bedrock Skin Pack (Free .mcpack)',
    h1: 'How to make a Minecraft Bedrock skin pack',
    description:
      'Make a custom skin pack for Minecraft Bedrock: paint or upload skins, export one .mcpack, import it on PC or phone, update it, or build the files by hand.',
    label: 'Make a Bedrock skin pack',
    icon: 'users',
    accent: 'accent-blue',
  }),
  guide({
    slug: 'make-shaders-without-mods',
    blurb: 'What vanilla Java shader packs and Bedrock Vibrant Visuals can do.',
    // The old snippet answered "yes" outright; this one promises what the page adds: limits, versions and a maker.
    title: 'Minecraft Shaders Without Mods or OptiFine — Make Your Own',
    h1: 'Can you get Minecraft shaders without mods?',
    description:
      'What no-mod shader packs can and can’t do on Java 1.17+ and Bedrock, which versions they work on, and a free maker with presets to build yours in minutes.',
    label: 'Shaders without mods',
    icon: 'sun',
    accent: 'accent-purple',
  }),
  guide({
    slug: 'bedrock-vibrant-visuals-settings',
    blurb: 'Turn it on, fix it when it’s greyed out, and change sun, fog and water.',
    // Almost every search that shows this page is "how to turn on / get / use vibrant visuals".
    // The quick-answer box already answers on the page; the snippet promises the fix for the greyed-out option too.
    title: 'How to Turn On Vibrant Visuals (and Fix It if Greyed Out)',
    h1: 'How to turn on Vibrant Visuals and change its settings',
    description:
      'The exact menu to turn it on, why it can be greyed out or missing and how to fix that, which devices support it, and how to tune sun, fog and water.',
    label: 'Vibrant Visuals settings',
    icon: 'cloud-sun',
    accent: 'accent-purple',
  }),
  guide({
    slug: 'java-vs-bedrock-packs',
    blurb: 'Files, folders, formats, shaders and skins compared side by side.',
    title: 'Java Texture Packs on Bedrock? Convert Yours Free in Minutes',
    h1: 'Java vs Bedrock texture packs: differences and how to convert',
    description:
      'Not directly: Java packs are a .zip with pack.mcmeta, Bedrock needs an .mcpack. Convert yours free in your browser and see what changes, file by file.',
    label: 'Java vs Bedrock packs',
    icon: 'gamepad',
    accent: 'accent-blue',
  }),
  guide({
    slug: 'convert-java-to-bedrock-texture-pack',
    blurb: 'Turn a Java pack into a Bedrock .mcpack, or back, in a few clicks.',
    title: 'How to Convert a Java Texture Pack to Bedrock (and Back)',
    h1: 'How to convert a Java texture pack to Bedrock',
    description:
      'Convert a Minecraft Java texture pack to a Bedrock .mcpack (or Bedrock to Java) for free: what converts, what does not, and how to install the result.',
    label: 'Convert Java to Bedrock',
    icon: 'repeat',
    accent: 'accent-blue',
  }),
  guide({
    slug: 'merge-texture-packs',
    blurb: 'Combine several packs into one, with the pack order you choose.',
    title: 'How to Merge Minecraft Texture Packs (Java & Bedrock)',
    h1: 'How to merge Minecraft texture packs',
    description:
      'Combine several Minecraft texture packs into one for a server, a Realm or sharing: which pack wins, what gets merged, and doing it online or by hand.',
    label: 'Merge texture packs',
    icon: 'git-merge',
    accent: 'accent-green',
  }),
];

/** Every page that is prerendered, listed in the sitemap and open to search engines. */
export const PUBLIC_PAGES: PageMeta[] = [HOME_META, TOOL_META.textures, TOOL_META.painting, TOOL_META.gui, TOOL_META.disc, TOOL_META.glint, TOOL_META.converter, TOOL_META.merge, TOOL_META.doctor, TOOL_META.totem, TOOL_META.fonts, TOOL_META.skins, TOOL_META.skinpack, TOOL_META.cape, TOOL_META.shaders, HELP_META, ABOUT_META, ALL_META, GUIDES_META, ...GUIDES, PRIVACY_META];

// ---------------------------------------------------------------- translations

/** Translated title, description and short name of one page. */
export interface PageText {
  title: string;
  description: string;
  label: string;
}

export interface GuidePageText extends PageText {
  h1: string;
  blurb: string;
}

/**
 * One language's page texts. A page counts as translated (and gets its own URL, hreflang links and
 * sitemap entry) once it has an entry here and its content in src/i18n/<lang>/content.ts.
 */
export interface MetaTranslation {
  /** By English route path: '/', '/textures', '/help', '/guides'... */
  pages: Partial<Record<string, PageText>>;
  /** By guide slug */
  guides: Partial<Record<string, GuidePageText>>;
}

/**
 * Public pages (English route paths, guides as '/guides/<slug>') that a language has no translation
 * of: every other public page exists in every language. Must match the languages' meta files (a
 * unit test checks): this is how the app knows a page's languages without loading their text.
 */
export const UNTRANSLATED: Record<TranslatedLocale, readonly string[]> = { de: [], es: [], 'pt-br': [], ja: [], ru: [], fr: [], pl: [] };

/** The translations of the languages loaded so far (registerMeta). */
export const META_TRANSLATIONS: Partial<Record<TranslatedLocale, MetaTranslation>> = {};

export function registerMeta(locale: TranslatedLocale, meta: MetaTranslation): void {
  META_TRANSLATIONS[locale] = meta;
}

const trimSlash = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p);

/** Language of a page (English when not set). */
export const metaLocale = (m: PageMeta): Locale => m.locale ?? DEFAULT_LOCALE;
/** Route path of a page without its language folder. */
export const metaRoute = (m: PageMeta): string => m.route ?? m.path;

/** English meta of a public route path ('/help'), or undefined. */
function englishMeta(route: string): PageMeta | undefined {
  const p = trimSlash(route);
  return PUBLIC_PAGES.find((m) => m.path === p);
}

/** English meta of a public route path when the page exists in `locale` too. */
function existingMeta(route: string, locale: Locale): PageMeta | undefined {
  const en = englishMeta(route);
  return en && (locale === 'en' || !UNTRANSLATED[locale].includes(en.path)) ? en : undefined;
}

/**
 * Meta of a public page in one language ('/textures', 'de'); undefined when it is not public or not
 * translated. (Its text needs the language loaded; until then the page has its English text.)
 */
export function pageMeta(route: string, locale: Locale): PageMeta | undefined {
  const en = existingMeta(route, locale);
  if (!en || locale === 'en') return en;
  const t = META_TRANSLATIONS[locale];
  const text = en.kind === 'guide' ? t?.guides[(en as GuideMeta).slug] : t?.pages[en.path];
  return { ...en, ...text, locale, route: en.path, path: prefixPath(en.path, locale) };
}

/** Path of a public page in one language ('/textures', 'de' -> '/de/textures'), or undefined when it is not there. */
export function pagePath(route: string, locale: Locale): string | undefined {
  const en = existingMeta(route, locale);
  return en && prefixPath(en.path, locale);
}

/** A guide's meta in one language, or undefined when it is not translated. */
export function guideMeta(slug: string, locale: Locale): GuideMeta | undefined {
  const en = GUIDES.find((g) => g.slug === slug);
  return en ? (pageMeta(en.path, locale) as GuideMeta | undefined) : undefined;
}

/** The guides available in a language, in the English order. */
export function guidesIn(locale: Locale): GuideMeta[] {
  return GUIDES.map((g) => guideMeta(g.slug, locale)).filter((g): g is GuideMeta => !!g);
}

/** Every language a public route path is available in (English first). */
export function pageLocales(route: string): Locale[] {
  return LOCALES.filter((l) => !!existingMeta(route, l));
}

/** Translated pages of one language, in sitemap order. */
export function translatedPages(locale: TranslatedLocale): PageMeta[] {
  return PUBLIC_PAGES.map((m) => pageMeta(m.path, locale)).filter((m): m is PageMeta => !!m);
}

/** Every public page in every language: English first, then each translation. */
export function allPublicPages(): PageMeta[] {
  return [...PUBLIC_PAGES, ...TRANSLATED_LOCALES.flatMap(translatedPages)];
}

/**
 * Route path in a language's folder when that page exists there ('/help#faq', 'de' ->
 * '/de/help#faq'). Public pages without a translation stay English; app pages (projects, the UI
 * kit) always follow the language. Paths that already name a language folder are kept.
 */
export function localizedPath(path: string, locale: Locale): string {
  const m = /^([^?#]*)(.*)$/.exec(path)!;
  const route = m[1] || '/';
  if (locale === DEFAULT_LOCALE || splitLocale(route).locale !== DEFAULT_LOCALE) return path;
  if (/\.[a-z0-9]{1,8}$/i.test(route)) return path; // site files
  if (englishMeta(route) && !existingMeta(route, locale)) return path;
  return prefixPath(path, locale);
}

/** Meta for a page path in any language ('/help', '/help/', '/de/help'), or undefined for private and unknown paths. */
export function publicPageMeta(path: string): PageMeta | undefined {
  const { locale, path: route } = splitLocale(trimSlash(path));
  return pageMeta(route, locale);
}
