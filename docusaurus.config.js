// @ts-check
import fs from 'node:fs';
import {themes as prismThemes} from 'prism-react-renderer';

const REPO_URL = 'https://github.com/nomorevalidAndcherrybyte/Nuvereth';
const STEAM_URL = 'https://store.steampowered.com/app/5829510/Nuvereth';

// Kendi alan adını bağlarsan SITE_URL ve BASE_PATH değerlerini burada değiştir
// (örnek: SITE_URL = 'https://wiki.nuvereth.com', BASE_PATH = '/').
const SITE_URL = 'https://wiki.nomorevalid.com';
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
  'pt-BR': 'A wiki oficial de Nuvereth',
  'zh-Hans': 'Nuvereth 官方 Wiki',
};

// Arama dizini her dil için o dilin kök bulma kurallarıyla oluşturulur. Oyundaki özel adlar
// İngilizce kaldığı için İngilizce kurallar da eklenir. Eklenti dil kurallarını işlem başına
// bir kez yüklediğinden diller ayrı işlemlerde derlenir (.github/workflows/deploy.yml).
const SEARCH_LANGUAGES = {
  tr: ['tr', 'en'],
  en: ['en'],
  de: ['de', 'en'],
  es: ['es', 'en'],
  fr: ['fr', 'en'],
  it: ['it', 'en'],
  'pt-BR': ['pt', 'en'],
  ja: ['ja', 'en'],
  'zh-Hans': ['en', 'zh'],
};

const searchLanguages = SEARCH_LANGUAGES[LOCALE] ?? SEARCH_LANGUAGES.tr;

// Ziyaretçinin hareket tercihini sayfa çizilmeden önce uygular (titreme ya da yanıp sönme olmasın).
// Önce üst menüdeki "Animasyonları azalt" düğmesiyle kaydedilen seçim, yoksa sistem ayarı geçerlidir.
const MOTION_SCRIPT = `(function(){var s=null;try{s=localStorage.getItem('nv-motion')}catch(e){}var m=(s==='reduce'||s==='full')?s:(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches?'reduce':'full');document.documentElement.setAttribute('data-nv-motion',m)})();`;


/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Nuvereth Wiki',
  tagline: TAGLINES[LOCALE] ?? TAGLINES.tr,

  favicon: 'img/favicon.png',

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

  headTags: [
    {tagName: 'link', attributes: {rel: 'apple-touch-icon', href: `${BASE_PATH}img/apple-touch-icon.png`}},
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://fonts.googleapis.com'}},
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous'}},
  ],

  // Başlıklar için Cormorant Garamond, "Nuvereth Wiki" yazısı için logoya uyan Cinzel
  stylesheets: [
    'https://fonts.googleapis.com/css2?family=Cinzel:wght@600&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&display=swap',
  ],

  // Mum ışığı imleç, sayfa geçişleri, kaydırınca belirme ve okuma çubuğu
  clientModules: ['./src/clientModules/nvEffects.js'],

  plugins: [
    function nvMotionPreference() {
      return {
        name: 'nv-motion-preference',
        injectHtmlTags() {
          return {headTags: [{tagName: 'script', innerHTML: MOTION_SCRIPT}]};
        },
      };
    },
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      /** @type {import('@easyops-cn/docusaurus-search-local').PluginOptions} */
      ({
        hashed: true,
        language: searchLanguages,
        indexBlog: true,
        blogRouteBasePath: 'guncellemeler',
        blogDir: 'guncellemeler',
        docsRouteBasePath: '/',
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        searchResultLimits: 8,
      }),
    ],
  ],

  i18n: {
    defaultLocale: 'tr',
    // Yalnızca i18n/ altında çeviri klasörü olan diller yayınlanır.
    locales: ['tr', 'en', 'de', 'es', 'fr', 'it', 'pt-BR', 'ja', 'zh-Hans'].filter(
      (l) => l === 'tr' || fs.existsSync(`i18n/${l}`),
    ),
    // Her dilin adresi açıkça yazılır. Yayında diller ayrı ayrı derlendiği için
    // (docusaurus build --locale <dil>) Docusaurus bunları kendisi çıkaramıyor.
    localeConfigs: {
      tr: {label: 'Türkçe', htmlLang: 'tr', baseUrl: BASE_PATH},
      en: {label: 'English', htmlLang: 'en', baseUrl: `${BASE_PATH}en/`},
      de: {label: 'Deutsch', htmlLang: 'de', baseUrl: `${BASE_PATH}de/`},
      es: {label: 'Español', htmlLang: 'es', baseUrl: `${BASE_PATH}es/`},
      fr: {label: 'Français', htmlLang: 'fr', baseUrl: `${BASE_PATH}fr/`},
      it: {label: 'Italiano', htmlLang: 'it', baseUrl: `${BASE_PATH}it/`},
      'pt-BR': {label: 'Português (Brasil)', htmlLang: 'pt-BR', baseUrl: `${BASE_PATH}pt-BR/`},
      ja: {label: '日本語', htmlLang: 'ja', baseUrl: `${BASE_PATH}ja/`},
      'zh-Hans': {label: '简体中文', htmlLang: 'zh-Hans', baseUrl: `${BASE_PATH}zh-Hans/`},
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
          // ":::spoiler[Başlık] ... :::" ile bulanık, tıklayınca açılan spoiler kutusu
          admonitions: {keywords: ['spoiler'], extendDefaults: true},
        },
        // Güncellemeler: yama notları ve duyurular (guncellemeler/ klasöründe)
        blog: {
          path: 'guncellemeler',
          routeBasePath: 'guncellemeler',
          blogTitle: 'Güncellemeler',
          blogDescription: 'Nuvereth yama notları ve wiki duyuruları.',
          blogSidebarTitle: 'Son güncellemeler',
          blogSidebarCount: 'ALL',
          showReadingTime: false,
          editUrl: `${REPO_URL}/edit/main/`,
          editLocalizedFiles: true,
          onInlineAuthors: 'ignore',
          onUntruncatedBlogPosts: 'ignore',
          feedOptions: {type: 'all', copyright: `© ${new Date().getFullYear()} Nuvereth`},
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Link paylaşıldığında (Discord, X, WhatsApp...) görünen görsel
      image: 'img/marka/sosyal.jpg',
      metadata: [{name: 'theme-color', content: '#060a16'}],
      colorMode: {
        // Site her zaman koyu temayla açılır; ziyaretçi isterse açık temaya geçebilir.
        defaultMode: 'dark',
        respectPrefersColorScheme: false,
      },
      docs: {
        sidebar: {
          hideable: true,
          autoCollapseCategories: true,
        },
      },
      navbar: {
        title: 'Nuvereth Wiki',
        logo: {alt: 'Nuvereth', src: 'img/marka/ikon.png'},
        items: [
          {to: '/bolgeler', label: 'Bölgeler', position: 'left'},
          {to: '/mekanikler', label: 'Mekanikler', position: 'left'},
          {to: '/dusmanlar/bekciler', label: 'Bekçiler', position: 'left'},
          {to: '/dusmanlar/karanligin-sakinleri', label: 'Canavarlar', position: 'left'},
          {to: '/rehberler', label: 'Rehberler', position: 'left'},
          {to: '/guncellemeler', label: 'Güncellemeler', position: 'left'},
          {type: 'search', position: 'right'},
          {type: 'custom-motionToggle', position: 'right'},
          {type: 'localeDropdown', position: 'right'},
          {href: STEAM_URL, label: 'Steam', position: 'right'},
          {href: REPO_URL, label: 'GitHub', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        logo: {alt: 'Nuvereth', src: 'img/marka/logo.webp', width: 280},
        links: [
          {
            title: 'Wiki',
            items: [
              {label: 'Ana Sayfa', to: '/'},
              {label: 'Başlangıç Rehberi', to: '/rehberler/baslangic-rehberi'},
              {label: 'Kontroller', to: '/oyun-hakkinda/kontroller'},
              {label: 'Krallık Haritası', to: '/bolgeler'},
              {label: 'Güncellemeler', to: '/guncellemeler'},
              {label: 'Steam', href: STEAM_URL},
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
        copyright: `© ${new Date().getFullYear()} Nuvereth`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
