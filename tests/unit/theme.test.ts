import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = join(import.meta.dirname, '../..');
const files = (dir) =>
  readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? files(join(dir, f)) : [join(dir, f)]));
const read = (path) => readFileSync(join(root, path), 'utf8');
const modules = ['app', 'components'].flatMap((d) => files(join(root, d))).filter((f) => f.endsWith('.module.css'));
const theme = read('app/theme.css');

describe('the theme', () => {
  it('keeps its values as CSS variables in app/theme.css, with the primary colour', () => {
    expect(theme).toMatch(/:root\s*{[^}]*--color-primary:\s*#2563eb;/);
  });

  it('is used by the CSS modules through var()', () => {
    const uses = modules.filter((f) => /var\(--(color|space)-/.test(readFileSync(f, 'utf8')));
    expect(uses.length).toBeGreaterThanOrEqual(8);
    expect(read('app/base.css')).toMatch(/\.button\s*{[^}]*background:\s*var\(--color-primary\);/);
  });

  it('has a spacing scale', () => {
    for (const step of ['--space-1', '--space-2', '--space-3', '--space-4', '--space-6', '--space-8']) {
      expect(theme).toContain(`${step}:`);
    }
  });

  it('has a dark value', () => {
    expect(theme).toMatch(/@media \(prefers-color-scheme: dark\)\s*{\s*:root\s*{[^}]*--color-bg:/);
  });

  it('has one fixed colour written outside the theme', () => {
    expect(read('components/ProductCard.module.css')).toMatch(/color:\s*#b45309;/);
  });

  it('has two breakpoints written as plain media queries in the CSS modules', () => {
    const all = modules.map((f) => readFileSync(f, 'utf8')).join('\n');
    expect(all).toContain('@media (min-width: 768px)');
    expect(all).toContain('@media (min-width: 1024px)');
  });

  it('turns animations off under the reduced-motion setting', () => {
    expect(read('app/base.css')).toMatch(/@media \(prefers-reduced-motion: reduce\)/);
  });
});

describe('the locked footer', () => {
  it('is owned through CODEOWNERS at the app\'s root', () => {
    expect(read('CODEOWNERS')).toMatch(/^\/components\/Footer\.tsx @sample-shop\/brand-team$/m);
  });
});
