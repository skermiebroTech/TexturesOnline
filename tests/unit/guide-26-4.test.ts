/**
 * The "what's new for texture packs in 26.4" guide against the game: its numbers, renamed and removed
 * files, the jukebox and cube_top example and the ice sounds are checked on the 26.3 and 26.4 client
 * jars (TO_FIXTURES/client-26.3.jar and client-26.4.jar, never stored in the repo). Skips without them.
 * The page itself (sections, translations) is covered by the SEO tests.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { unzipSync } from 'fflate';
import { GUIDE_CONTENT } from '../../src/tools/guides/content';
import { CUBE_TOP_FIX } from '../../src/tools/guides/release-files';
import { KNOWN_RELEASE_FORMATS } from '../../src/editions/java/packformats';
import { loadJavaRenames } from '../../src/editions/convert/maps';
import { javaJarPath } from '../tools/models/fixtures';

const OLD = javaJarPath('26.3');
const NEW = javaJarPath('26.4');
const SKIP = OLD && NEW ? false : 'Minecraft 26.3 and 26.4 jars not found (set TO_FIXTURES to a folder with client-26.3.jar and client-26.4.jar)';
const A = 'assets/minecraft/';

/** Every file of a jar under assets/minecraft/ (names), with the JSON files and version.json read. */
function jar(path: string): { names: Set<string>; json: (p: string) => Record<string, unknown> | undefined } {
  const names = new Set<string>();
  const files = unzipSync(new Uint8Array(readFileSync(path)), {
    filter: (f) => {
      if (f.name.startsWith(A) && !f.name.endsWith('/')) names.add(f.name.slice(A.length));
      return f.name === 'version.json' || ((f.name.startsWith(`${A}models/`) || f.name.startsWith('data/minecraft/block_sound_set/')) && f.name.endsWith('.json'));
    },
  });
  return { names, json: (p) => (files[p] ? (JSON.parse(new TextDecoder().decode(files[p])) as Record<string, unknown>) : undefined) };
}

const added = (a: Set<string>, b: Set<string>) => [...b].filter((p) => !a.has(p));
const guideText = () => JSON.stringify(GUIDE_CONTENT.find((g) => g.meta.slug === 'minecraft-26-4-texture-pack-changes'));

test('26.4 guide: pack format and the counts of new blocks, items, models and textures', { skip: SKIP }, () => {
  const old = jar(OLD!);
  const now = jar(NEW!);
  const pv = now.json('version.json')!.pack_version as { resource_major: number; resource_minor: number };
  assert.deepEqual({ major: pv.resource_major, minor: pv.resource_minor }, KNOWN_RELEASE_FORMATS['26.4']);
  const neu = added(old.names, now.names);
  const count = (re: RegExp) => neu.filter((p) => re.test(p)).length;
  const text = guideText();
  assert.equal(count(/^blockstates\//), 25);
  assert.equal(count(/^items\//), 28);
  assert.equal(count(/^models\/.*\.json$/), 76);
  assert.equal(count(/^textures\/.*\.png$/), 54);
  for (const phrase of ['25 blocks and 28 items', '54 new PNG textures and 76 new models']) assert.ok(text.includes(phrase), phrase);
  // every new texture is named in the guide's table (block and item textures by their file name)
  for (const p of neu.filter((x) => /^textures\/(block|item|entity|mob_effect)\/.*\.png$/.test(x))) {
    const name = p.slice(p.lastIndexOf('/') + 1, -4);
    assert.ok(text.includes(name) || /brittle_ice_[12]|freezing_[1-4]/.test(name), `${p} in the guide`);
  }
});

test('26.4 guide: renamed and removed GUI sprites, the removed model and shaders', { skip: SKIP }, async () => {
  const old = jar(OLD!);
  const now = jar(NEW!);
  const S = 'textures/gui/sprites/';
  const step = (await loadJavaRenames()).steps.find((s) => s.version === '26.4')!;
  const text = guideText();
  for (const [from, to] of Object.entries(step.renames)) {
    const [a, b] = [from, to as string].map((x) => x.replace('gui/sprites/', ''));
    assert.ok(old.names.has(`${S}${a}.png`) && !now.names.has(`${S}${a}.png`) && now.names.has(`${S}${b}.png`), `${a} → ${b}`);
    assert.ok(text.includes(`${a}.png`) && text.includes(`${b}.png`), `the guide names ${a} and ${b}`);
  }
  for (const r of step.removed ?? []) {
    const a = r.replace('gui/sprites/', '');
    assert.ok(old.names.has(`${S}${a}.png`) && !now.names.has(`${S}${a}.png`));
    assert.ok(text.includes(a), `the guide names ${a}`);
  }
  assert.ok(old.names.has('models/block/cube_top.json') && !now.names.has('models/block/cube_top.json'));
  for (const f of ['shaders/core/screenquad.vsh', 'shaders/core/blit_depth.fsh']) assert.ok(old.names.has(f) && !now.names.has(f), f);
  for (const f of ['shaders/core/screentriangle.vsh', 'shaders/include/fullscreen_triangle.glsl', 'shaders/core/blit_clouds.fsh', 'shaders/core/blit_depth_bounds.fsh', 'shaders/core/sky_occluder.vsh', 'shaders/core/sky_occluder.fsh']) {
    assert.ok(!old.names.has(f) && now.names.has(f), f);
  }
});

/** Each face of a block model's elements with the texture it ends up with, following the parents. */
function faces(get: (id: string) => Record<string, unknown> | undefined, id: string): string[] {
  const textures: Record<string, string> = {};
  let elements: { faces: Record<string, { texture: string }> }[] | undefined;
  for (let m = get(id); m; m = typeof m.parent === 'string' ? get(m.parent) : undefined) {
    for (const [k, v] of Object.entries((m.textures ?? {}) as Record<string, string>)) textures[k] ??= v;
    elements ??= m.elements as typeof elements;
  }
  const resolve = (t: string): string => (t.startsWith('#') && textures[t.slice(1)] ? resolve(textures[t.slice(1)]) : t.replace(/^minecraft:/, ''));
  return (elements ?? []).flatMap((e) => Object.entries(e.faces).map(([dir, f]) => `${dir}=${resolve(f.texture)}`)).sort();
}

test('26.4 guide: the cube_bottom_top jukebox example draws what cube_top drew, and 26.4 has jukebox_bottom', { skip: SKIP }, () => {
  const old = jar(OLD!);
  const now = jar(NEW!);
  const id = (p: string) => `${A}models/${p.replace(/^minecraft:/, '')}.json`;
  const before = faces((p) => old.json(id(p)), 'block/jukebox');
  const example = JSON.parse(CUBE_TOP_FIX) as Record<string, unknown>;
  const after = faces((p) => (p === 'example' ? example : now.json(id(p))), 'example');
  assert.deepEqual(after, before);
  assert.ok(before.includes('down=block/jukebox_side'));
  assert.equal(now.json(id('block/jukebox'))!.parent, 'minecraft:block/cube_bottom_top');
  assert.ok(faces((p) => now.json(id(p)), 'block/jukebox').includes('down=block/jukebox_bottom'));
  assert.ok(now.names.has('textures/block/jukebox_bottom.png'));
});

test('26.4 guide: ice, packed ice, blue ice and frosted ice have sound sets of their own', { skip: SKIP }, () => {
  const now = jar(NEW!);
  for (const b of ['ice', 'packed_ice', 'blue_ice', 'frosted_ice']) {
    const set = now.json(`data/minecraft/block_sound_set/${b}.json`);
    assert.equal(set?.break_sound, `minecraft:block.${b}.break`, b);
    assert.ok(guideText().includes(`block.${b}.*`), b);
  }
});
