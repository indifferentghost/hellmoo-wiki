import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import { buildCss } from './generate-css.ts';

describe('buildCss', () => {
  it('generates the utilities header and core sections', () => {
    const css = buildCss();

    expect(css).toContain('/* Generated file: scripts/generate-css.ts */');
    expect(css).toContain('/* Layout */');
    expect(css).toContain('/* Spacing */');
    expect(css).toContain('/* Typography */');
    expect(css).toContain('/* Color */');
    expect(css).toContain('/* Borders */');
  });

  it('includes key utility classes used by templates', () => {
    const css = buildCss();

    expect(css).toContain('.wrap {');
    expect(css).toContain('.pv4 {');
    expect(css).toContain('padding-block: var(--size-4);');
    expect(css).toContain('.f1 {');
    expect(css).toContain('.muted {');
    expect(css).toContain('color: var(--site-muted);');
    expect(css).toContain('.bg-surface {');
    expect(css).toContain('background: var(--site-surface);');
    expect(css).toContain('.bb {');
    expect(css).toContain('border-bottom: 1px solid var(--site-line);');
  });

  it('matches the generated stylesheet on disk', async () => {
    const css = buildCss();
    const file = await readFile(path.resolve('src/assets/styles/utilities.generated.css'), 'utf8');

    expect(css).toBe(file);
  });
});
