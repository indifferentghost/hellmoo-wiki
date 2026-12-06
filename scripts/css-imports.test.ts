import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

describe('main.css imports', () => {
  it('keeps @import statements consecutive at the top of the file', async () => {
    const css = await readFile(path.resolve('src/assets/styles/main.css'), 'utf8');
    const lines = css.split('\n');

    let seenImport = false;
    let importBlockEnded = false;

    for (const line of lines) {
      const trimmed = line.trim();
      const isImport = trimmed.startsWith('@import ');
      const isIgnorable =
        trimmed === '' ||
        trimmed.startsWith('/*') ||
        trimmed.startsWith('*') ||
        trimmed.startsWith('*/');

      if (isImport) {
        expect(importBlockEnded).toBe(false);
        seenImport = true;
        continue;
      }

      if (seenImport && !isIgnorable) {
        importBlockEnded = true;
      }
    }

    expect(seenImport).toBe(true);
  });
});
