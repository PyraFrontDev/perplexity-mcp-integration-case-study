// @ts-check
/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Blender and Excalidraw MCP connectors',
  tagline: 'A Perplexity integration on Windows with Caddy and Tailscale Funnel',
  favicon: 'img/favicon.svg',
  url: 'https://example.invalid',
  baseUrl: '/',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'throw',
  i18n: {defaultLocale: 'en', locales: ['en']},
  presets: [
    ['classic', {
      docs: {sidebarPath: './sidebars.js', routeBasePath: 'docs'},
      blog: false,
      theme: {customCss: './src/css/custom.css'},
    }],
  ],
  themeConfig: {
    navbar: {
      title: 'MCP connectors',
      items: [
        {to: '/docs/overview', label: 'Documentation', position: 'left'},
        {to: '/docs/verification', label: 'Verification', position: 'left'},
        {to: '/docs/limitations', label: 'Known gaps', position: 'left'},
      ],
    },
    footer: {style: 'dark', copyright: 'Documentation of a private setup. No live endpoints are listed.'},
  },
};
module.exports = config;
