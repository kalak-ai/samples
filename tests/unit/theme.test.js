import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const src = join(import.meta.dirname, '../../src');
const files = (dir) =>
  readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? files(join(dir, f)) : [join(dir, f)]));
const styled = files(src).filter((f) => /\.(vue|css)$/.test(f));
const theme = readFileSync(join(src, 'theme.css'), 'utf8');

describe('the theme', () => {
  it('keeps its values as CSS variables in src/theme.css, with the primary colour', () => {
    expect(theme).toMatch(/:root\s*{[^}]*--color-primary:\s*#2563eb;/);
  });

  it('uses --color-primary in seven places, the buttons\' background among them', () => {
    const uses = styled.flatMap((f) => readFileSync(f, 'utf8').match(/var\(--color-primary\)/g) ?? []);
    expect(uses).toHaveLength(7);
    expect(readFileSync(join(src, 'base.css'), 'utf8')).toMatch(/\.button\s*{[^}]*background:\s*var\(--color-primary\);/);
  });

  it('has a spacing scale', () => {
    for (const step of ['--space-1', '--space-2', '--space-3', '--space-4', '--space-6', '--space-8']) {
      expect(theme).toContain(`${step}:`);
    }
  });

  it('has a light and a dark theme', () => {
    expect(theme).toMatch(/@media \(prefers-color-scheme: dark\)\s*{\s*:root\s*{[^}]*--color-bg:/);
  });

  it('has one fixed colour written outside the theme', () => {
    expect(readFileSync(join(src, 'Card.vue'), 'utf8')).toMatch(/color:\s*#b45309;/);
  });

  it('has two breakpoints written as plain media queries', () => {
    const all = styled.map((f) => readFileSync(f, 'utf8')).join('\n');
    expect(all).toContain('@media (min-width: 768px)');
    expect(all).toContain('@media (min-width: 1024px)');
  });

  it('turns animations off under the reduced-motion setting', () => {
    expect(readFileSync(join(src, 'base.css'), 'utf8')).toMatch(/@media \(prefers-reduced-motion: reduce\)/);
  });
});

describe('the locked footer', () => {
  it('is owned through CODEOWNERS at the app\'s root', () => {
    const owners = readFileSync(join(import.meta.dirname, '../../CODEOWNERS'), 'utf8');
    expect(owners).toMatch(/^\/src\/AppFooter\.vue @sample-shop\/brand-team$/m);
  });
});
