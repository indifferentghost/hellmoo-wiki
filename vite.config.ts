import { defineConfig } from 'vite';

import { buildCss } from './scripts/generate-css.ts';

const UTILITIES_IMPORT = "@import 'virtual:hellmoo-utilities.css';";

export default defineConfig({
  plugins: [
    {
      name: 'hellmoo-utilities-css',
      enforce: 'pre',
      transform(code: string, id: string): string | null {
        const cleanId = id.split('?')[0] ?? id;
        if (!cleanId.endsWith('/assets/styles/main.css')) {
          return null;
        }
        if (code.includes(UTILITIES_IMPORT)) {
          return code.replace(UTILITIES_IMPORT, buildCss());
        }
        const doubleQuoted = UTILITIES_IMPORT.replaceAll("'", '"');
        if (code.includes(doubleQuoted)) {
          return code.replace(doubleQuoted, buildCss());
        }
        return null;
      },
    },
  ],
});
