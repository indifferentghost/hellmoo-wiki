import { createRequire } from 'node:module';
import path from 'node:path';
import EleventyVitePlugin from '@11ty/eleventy-plugin-vite';

type EleventyConfigApi = {
  addPlugin: (plugin: unknown, options?: Record<string, unknown>) => void;
  addPassthroughCopy: (copy: string | Record<string, string>) => void;
  addWatchTarget: (target: string) => void;
  addGlobalData: (name: string, data: unknown) => void;
};

type PackageJson = {
  version: string;
};

const require = createRequire(import.meta.url);
const pkg = require('./package.json') as PackageJson;

const pathPrefix = process.env.BASE_PATH ?? '/hellmoo-wiki/';

export default function eleventyConfig(eleventyConfigApi: EleventyConfigApi): void {
  eleventyConfigApi.addGlobalData('build', {
    generatedAt: new Date().toISOString().slice(0, 10),
    version: pkg.version,
  });

  eleventyConfigApi.addPlugin(EleventyVitePlugin, {
    viteOptions: {
      base: pathPrefix,
      configFile: path.resolve('vite.config.ts'),
      build: {
        // Vite/Rolldown handles bundling.
        target: 'es2022',
      },
    },
  });

  // Asset sources must be present in Eleventy output so the Vite plugin can resolve/bundle them.
  eleventyConfigApi.addPassthroughCopy('src/assets/styles');
  eleventyConfigApi.addPassthroughCopy('src/assets/scripts');
  eleventyConfigApi.addPassthroughCopy({ 'src/public': '.' });

  eleventyConfigApi.addWatchTarget('src/assets/scripts/');
  eleventyConfigApi.addWatchTarget('src/assets/styles/');
}

export const config = {
  pathPrefix,
  dir: {
    input: 'src',
    output: '_site',
    includes: '_includes',
    data: '_data',
  },
  htmlTemplateEngine: 'njk',
  markdownTemplateEngine: 'njk',
};
