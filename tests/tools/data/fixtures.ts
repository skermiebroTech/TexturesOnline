import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Directory holding the research fixtures (real game jars, Bedrock samples, version lists).
 * Set TO_FIXTURES to point at it. Tests that need a fixture skip themselves when it is missing.
 */
export function fixturesDir(): string {
  return process.env.TO_FIXTURES || '/nonexistent-fixtures';
}

/**
 * The newest Mojang version manifest in the fixtures: manifest.json or a dated copy such as
 * manifest-2026-12-09.json, whichever lists the most recent version. manifest.json when none is there.
 */
export function newestManifest(): string {
  const dir = fixturesDir();
  if (!existsSync(dir)) return join(dir, 'manifest.json');
  const newest = (f: string): string => {
    try {
      const m = JSON.parse(readFileSync(join(dir, f), 'utf8')) as { versions: { releaseTime: string }[] };
      return m.versions.map((v) => v.releaseTime).sort().pop() ?? '';
    } catch {
      return '';
    }
  };
  const files = readdirSync(dir).filter((f) => /^manifest(-[\w.-]+)?\.json$/.test(f));
  const best = files.map((f) => [f, newest(f)] as const).sort((a, b) => (a[1] < b[1] ? 1 : a[1] > b[1] ? -1 : 0))[0];
  return join(dir, best?.[0] ?? 'manifest.json');
}
