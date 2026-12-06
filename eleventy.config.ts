import EleventyVitePlugin from '@11ty/eleventy-plugin-vite';

type EleventyConfigApi = {
  addPlugin: (plugin: unknown, options?: Record<string, unknown>) => void;
  addPassthroughCopy: (copy: string | Record<string, string>) => void;
  addWatchTarget: (target: string) => void;
};

const pathPrefix = process.env.BASE_PATH ?? '/hellmoo/';

export default function eleventyConfig(eleventyConfigApi: EleventyConfigApi): void {
  eleventyConfigApi.addPlugin(EleventyVitePlugin, {
    viteOptions: {
      base: pathPrefix,
      build: {
        // Vite handles bundling (Rolldown-powered in current Vite releases).
        target: 'es2022',
      },
    },
  });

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
