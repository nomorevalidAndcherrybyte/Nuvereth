// @ts-check
import fs from 'node:fs';
import {themes as prismThemes} from 'prism-react-renderer';

const REPO_URL = 'https://github.com/nomorevalidAndcherrybyte/Nuvereth';

// Kendi alan adını bağlarsan SITE_URL ve BASE_PATH değerlerini burada değiştir
// (örnek: SITE_URL = 'https://wiki.nuvereth.com', BASE_PATH = '/').
const SITE_URL = 'https://nomorevalidandcherrybyte.github.io';
const BASE_PATH = '/Nuvereth/';

// Sitenin dilleri. Türkçe varsayılan dildir ve kök adreste (/Nuvereth/) açılır,
// diğer diller kendi alt adreslerinde açılır (/Nuvereth/en/, /Nuvereth/de/ ...).
// Çeviriler i18n/<dil>/ klasörlerindedir.
const LOCALE = process.env.DOCUSAURUS_CURRENT_LOCALE ?? 'tr';

const TAGLINES = {
  tr: 'Nuvereth oyununun resmi wikisi',
  en: 'The official wiki of Nuvereth',
  de: 'Das offizielle Wiki zu Nuvereth',
  es: 'La wiki oficial de Nuvereth',
  fr: 'Le wiki officiel de Nuvereth',
  it: 'La wiki ufficiale di Nuvereth',
  ja: 'Nuvereth 公式 Wiki',
};

const MADE_WITH = {
  tr: 'Docusaurus ile yapıldı.',
  en: 'Built with Docusaurus.',
  de: 'Erstellt mit Docusaurus.',
  es: 'Hecho con Docusaurus.',
  fr: 'Réalisé avec Docusaurus.',
  it: 'Realizzato con Docusaurus.',
  ja: 'Docusaurus で作成。',
};

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Nuvereth Wiki',
  tagline: TAGLINES[LOCALE] ?? TAGLINES.tr,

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
    // Yalnızca i18n/ altında çeviri klasörü olan diller yayınlanır.
    locales: ['tr', 'en', 'de', 'es', 'fr', 'it', 'ja'].filter(
      (l) => l === 'tr' || fs.existsSync(`i18n/${l}`),
    ),
    localeConfigs: {
      tr: {label: 'Türkçe', htmlLang: 'tr'},
      en: {label: 'English', htmlLang: 'en'},
      de: {label: 'Deutsch', htmlLang: 'de'},
      es: {label: 'Español', htmlLang: 'es'},
      fr: {label: 'Français', htmlLang: 'fr'},
      it: {label: 'Italiano', htmlLang: 'it'},
      ja: {label: '日本語', htmlLang: 'ja'},
    },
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
          // "Bu sayfayı düzenle" bağlantısı her dilde o dilin dosyasını açar.
          editLocalizedFiles: true,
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
          {type: 'localeDropdown', position: 'right'},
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
        copyright: `© ${new Date().getFullYear()} Nuvereth. ${MADE_WITH[LOCALE] ?? MADE_WITH.tr}`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
