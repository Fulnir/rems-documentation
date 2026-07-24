// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightCatppuccin from '@catppuccin/starlight'

// https://astro.build/config
export default defineConfig({
	integrations: [
    starlight({
      plugins: [
              starlightCatppuccin({
                dark: { flavor: "macchiato", accent: "sky" },
                light: { flavor: "latte", accent: "sky" },
              }),
      ],
      title: {
        en: 'Yems Documentation',
        de: 'Yems Dokumentation',
      },
      favicon: 'favicon.svg',
      logo: {
              src: './src/assets/logo.svg',
            },
      // Lege Englisch als Standardsprache für diese Website fest.
            defaultLocale: 'root',
            locales: {
              // Englische Dokumentation in `src/content/docs/en/`
              root: {
                label: 'English',
                lang: 'en', // lang ist für Stammverzeichnis erforderlich
              },
              // Vereinfachte chinesische Dokumentation in `src/content/docs/zh-cn/`
              // 'zh-cn': {
              //   label: '简体中文',
              //   lang: 'zh-CN',
              // },
              // Arabische Dokumentation in `src/content/docs/ar/`
              de: {
                label: 'Deutsch',
              },
            },
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/fulnir/yems' }],
			sidebar: [
				{
					label: 'Guides',

          // Automatisches Erzeugen von Links für das Verzeichnis 'constellations'.
          items: [
            {

              autogenerate: { directory: 'guides' },
            }],
				},
				{
					label: 'Reference',
					items: [{ autogenerate: { directory: 'reference' } }],
				},
			],
		}),
	],
});
