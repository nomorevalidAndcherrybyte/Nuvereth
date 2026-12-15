// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

const REPO_URL = 'https://github.com/nomorevalidAndcherrybyte/Nuvereth';

// Kendi alan adını bağlarsan SITE_URL ve BASE_PATH değerlerini burada değiştir
// (örnek: SITE_URL = 'https://wiki.nuvereth.com', BASE_PATH = '/').
const SITE_URL = 'https://nomorevalidandcherrybyte.github.io';
const BASE_PATH = '/Nuvereth/';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Nuvereth Wiki',
  tagline: 'Nuvereth oyununun resmi wikisi',

  url: SITE_URL,
  baseUrl: BASE_PATH,
  organizationName: 'nomorevalidAndcherrybyte',
  projectName: 'Nuvereth',
  trailingSlash: false,

  onBrokenLinks: 'warn',

  markdown: {
    // .md dosyaları düz Markdown, .mdx dosyaları MDX olarak okunur.
    format: 'detect',
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'tr',
    locales: ['tr'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          editUrl: `${REPO_URL}/edit/main/`,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'dark',
        respectPrefersColorScheme: true,
      },
      docs: {
        sidebar: {
          hideable: true,
          autoCollapseCategories: true,
        },
      },
      navbar: {
        title: 'Nuvereth Wiki',
        items: [
          {to: '/bolgeler', label: 'Bölgeler', position: 'left'},
          {to: '/mekanikler', label: 'Mekanikler', position: 'left'},
          {to: '/dusmanlar', label: 'Düşmanlar', position: 'left'},
          {to: '/rehberler', label: 'Rehberler', position: 'left'},
          {href: REPO_URL, label: 'GitHub', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Wiki',
            items: [
              {label: 'Ana Sayfa', to: '/'},
              {label: 'Başlangıç Rehberi', to: '/rehberler/baslangic-rehberi'},
              {label: 'Kontroller', to: '/oyun-hakkinda/kontroller'},
              {label: 'Krallık Haritası', to: '/bolgeler'},
            ],
          },
          {
            title: 'Katkı',
            items: [
              {label: 'Wikiye Nasıl Katkı Verilir?', to: '/katki/wikiye-katki'},
              {label: 'GitHub', href: REPO_URL},
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} Nuvereth. Docusaurus ile yapıldı.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
