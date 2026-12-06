declare module '@11ty/eleventy-plugin-vite' {
  type EleventyVitePluginOptions = {
    viteOptions?: Record<string, unknown>;
  };

  type EleventyConfigLike = {
    addPlugin: (plugin: unknown, options?: EleventyVitePluginOptions) => void;
  };

  const plugin: (eleventyConfig: EleventyConfigLike, options?: EleventyVitePluginOptions) => void;

  export default plugin;
}
