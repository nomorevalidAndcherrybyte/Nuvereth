import React, {useEffect, useId, useRef, useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useHistory} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {fill, getRegionDescriptions, getStrings} from './strings';
import styles from './styles.module.css';

function useStrings() {
  const {i18n} = useDocusaurusContext();
  return [getStrings(i18n.currentLocale), i18n.currentLocale];
}

// Kullanıcı (sistem ayarı ya da üst menüdeki düğme) hareketi azaltmak istiyor mu?
function motionReduced() {
  return typeof document !== 'undefined' && document.documentElement.dataset.nvMotion === 'reduce';
}

/* ------------------------------------------------------------------ */
/* Hero: sahnedeki mumlar titrer, Wickling'in alevinden kıvılcım yükselir */
/* ------------------------------------------------------------------ */

// Görseldeki mum alevlerinin yerleri (görselin yüzdesi olarak)
const FLAMES = [
  {x: 49.9, y: 40.5, size: 15, main: true},
  {x: 38.8, y: 56.5, size: 6},
  {x: 61.7, y: 56.5, size: 6},
  {x: 57.8, y: 47.5, size: 9},
];

// Kıvılcımlar: çoğu Wickling'in alevinden, birkaçı sudan yükselir
const EMBERS = [
  {x: 49.6, y: 40, d: 7.5, delay: 0, dx: -26},
  {x: 50.4, y: 40, d: 9, delay: 1.8, dx: 34},
  {x: 49.9, y: 41, d: 8.2, delay: 3.6, dx: -12},
  {x: 50.2, y: 40, d: 10, delay: 5.1, dx: 22},
  {x: 49.4, y: 41, d: 8.8, delay: 6.7, dx: -40},
  {x: 38.8, y: 56, d: 9.5, delay: 2.6, dx: -18},
  {x: 61.7, y: 56, d: 10.5, delay: 4.4, dx: 20},
  {x: 30, y: 82, d: 12, delay: 1.2, dx: 30},
  {x: 70, y: 84, d: 13, delay: 7.2, dx: -24},
];

export function NvHero() {
  const [t] = useStrings();
  const history = useHistory();
  const searchPath = useBaseUrl('/search');
  const heroSrc = useBaseUrl('/img/marka/hero.webp');
  const logoSrc = useBaseUrl('/img/marka/logo.webp');
  const inputId = useId();
  const heroRef = useRef(null);
  const [query, setQuery] = useState('');

  // Görünmezken (aşağı kaydırılmışken) hero animasyonları durur, pil ve işlemci boşa harcanmaz.
  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([entry]) => {
      el.dataset.paused = entry.isIntersecting ? 'false' : 'true';
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onSubmit = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) {
      document.getElementById(inputId)?.focus();
      return;
    }
    history.push(`${searchPath}?q=${encodeURIComponent(q)}`);
  };

  return (
    <section ref={heroRef} className={clsx('nv-hero', styles.hero)}>
      <div className={styles.stage} aria-hidden="true">
        <div className={styles.media}>
          <img
            className={clsx('nv-img', styles.heroImg)}
            src={heroSrc}
            alt=""
            width={1920}
            height={620}
            fetchPriority="high"
            decoding="async"
          />
          {FLAMES.map((f, i) => (
            <span
              key={`${f.x}-${f.y}`}
              className={clsx(styles.flame, f.main && styles.flameMain)}
              style={{'--x': `${f.x}%`, '--y': `${f.y}%`, '--s': f.size, '--i': i}}
            />
          ))}
          <span className={styles.reflection} />
          {EMBERS.map((e) => (
            <span
              key={`${e.x}-${e.delay}`}
              className={styles.ember}
              style={{
                '--x': `${e.x}%`,
                '--y': `${e.y}%`,
                '--dx': `${e.dx}px`,
                animationDuration: `${e.d}s`,
                animationDelay: `${e.delay}s`,
              }}
            />
          ))}
        </div>
        <div className={styles.shade} />
      </div>

      <div className={styles.content}>
        <div className={clsx(styles.logoWrap, styles.enter)}>
          <img className={clsx('nv-img', styles.logo)} src={logoSrc} alt="Nuvereth" width={720} height={230} />
        </div>
        <p className={clsx(styles.tagline, styles.enter)} style={{animationDelay: '.22s'}}>
          {t.tagline}
        </p>
        <form role="search" className={clsx(styles.search, styles.enter)} style={{animationDelay: '.4s'}} onSubmit={onSubmit}>
          <label htmlFor={inputId} className="nv-sr-only">
            {t.searchLabel}
          </label>
          <svg className={styles.searchIcon} width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.6-3.6" />
          </svg>
          <input
            id={inputId}
            type="search"
            name="q"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            autoComplete="off"
            enterKeyHint="search"
          />
          <button type="submit" className={styles.searchBtn}>
            {t.searchButton}
          </button>
        </form>
        <div className={clsx(styles.ctas, styles.enter)} style={{animationDelay: '.56s'}}>
          <Link className={clsx('nv-btn', styles.btn, styles.btnPrimary)} to="/rehberler/baslangic-rehberi">
            {t.ctaStart}
          </Link>
          <Link className={clsx('nv-btn', styles.btn, styles.btnGhost)} to="/bolgeler">
            {t.ctaMap}
          </Link>
          <Link className={clsx('nv-btn', styles.btn, styles.btnGhost)} href={STEAM_URL}>
            {t.ctaSteam}
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* İstatistik şeridi: sayılar görünür olunca sıfırdan sayar              */
/* ------------------------------------------------------------------ */

const STEAM_URL = 'https://store.steampowered.com/app/5829510/Nuvereth';

const STAT_VALUES = [9, 81, 19, 10, 8, 9];

export function NvStats() {
  const [t] = useStrings();
  const ref = useRef(null);

  // Sayaç CSS ile çalışır (ilk boyamadan itibaren, JS beklemeden). Şerit ekranın dışındaysa
  // sayım bekletilir ve şerit görününce baştan başlatılır.
  useEffect(() => {
    const el = ref.current;
    if (!el || motionReduced() || typeof IntersectionObserver === 'undefined') return undefined;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return undefined;
    el.classList.add(styles.wait);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.remove(styles.wait);
        el.classList.add(styles.run);
        io.disconnect();
      },
      {threshold: 0.4},
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className={clsx('nv-wide', styles.stats)} aria-label={t.statsLabel}>
      <ul className={styles.statList}>
        {STAT_VALUES.map((n, i) => (
          <li key={t.stats[i]} className={styles.stat}>
            <span className={styles.statNum} style={{'--target': n}} aria-hidden="true" data-value={n} />
            <span className="nv-sr-only">{n} </span>
            <span className={styles.statLabel}>{t.stats[i]}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Bölge seçici: klavyeyle de kullanılabilen sekmeler                    */
/* ------------------------------------------------------------------ */

const REGIONS = [
  {slug: 'drowned-nave', title: 'The Drowned Nave', rooms: 16, altars: 4, keepers: ['The Chandler', 'The Censer Trio'], scene: true},
  {slug: 'lanternrest', title: 'Lanternrest', rooms: 6, altars: 2, keepers: ['The Lamplighter'], scene: false},
  {slug: 'tallow-market', title: 'Tallow Market', rooms: 6, altars: 1, keepers: ['The Waxwright'], scene: false},
  {slug: 'weeping-cistern', title: 'The Weeping Cistern', rooms: 8, altars: 2, keepers: ['The Mourner'], scene: true},
  {slug: 'silent-belfry', title: 'The Silent Belfry', rooms: 9, altars: 2, keepers: ['The Bellwarden'], scene: true},
  {slug: 'bellfounders-hall', title: "Bellfounder's Hall", rooms: 9, altars: 2, keepers: ['The Bellfounder'], scene: false},
  {slug: 'candle-gardens', title: 'The Candle Gardens', rooms: 9, altars: 2, keepers: ['The Wickmother'], scene: true},
  {slug: 'unlit-archive', title: 'The Unlit Archive', rooms: 9, altars: 2, keepers: ['The Archivist'], scene: true},
  {slug: 'wickless-deep', title: 'The Wickless Deep', rooms: 9, altars: 2, keepers: null, scene: true},
];

function regionImage(r) {
  return r.scene ? `/img/ekran/${r.slug}.webp` : `/img/harita/${r.slug}.webp`;
}

export function NvRegions() {
  const [t, locale] = useStrings();
  const descriptions = getRegionDescriptions(locale);
  const baseUrl = useBaseUrl('/');
  const [selected, setSelected] = useState(0);
  const tabs = useRef([]);
  const prefetched = useRef(new Set());
  const uid = useId();
  const region = REGIONS[selected];
  const imgSrc = useBaseUrl(regionImage(region));

  // Bir sekmenin üstüne gelince ya da odaklanınca görselini önceden yükle; geçiş anında boşluk olmasın.
  const prefetch = (r) => {
    const src = baseUrl.replace(/\/$/, '') + regionImage(r);
    if (prefetched.current.has(src)) return;
    prefetched.current.add(src);
    const img = new Image();
    img.src = src;
  };

  const select = (i, focus) => {
    const next = (i + REGIONS.length) % REGIONS.length;
    setSelected(next);
    const tab = tabs.current[next];
    if (!tab) return;
    if (focus) tab.focus({preventScroll: true});
    // Dar ekranda sekmeler yatay kayar: seçilen sekmeyi ortaya getir.
    const row = tab.parentElement;
    if (row && row.scrollWidth > row.clientWidth) {
      row.scrollTo({
        left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2,
        behavior: motionReduced() ? 'auto' : 'smooth',
      });
    }
  };

  const onKeyDown = (e) => {
    const keys = {
      ArrowRight: selected + 1,
      ArrowDown: selected + 1,
      ArrowLeft: selected - 1,
      ArrowUp: selected - 1,
      Home: 0,
      End: REGIONS.length - 1,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    select(keys[e.key], true);
  };

  const tabId = (i) => `${uid}-tab-${i}`;
  const panelId = `${uid}-panel`;

  return (
    <section className={clsx('nv-wide', 'nv-reveal-me', styles.regions)} aria-labelledby={`${uid}-heading`}>
      <header className={styles.regionsHead}>
        <p className={styles.eyebrow}>{t.eyebrow}</p>
        <h2 id={`${uid}-heading`} className={clsx('nv-h', styles.regionsHeading)}>
          {t.regionsHeading}
        </h2>
        <span className={styles.rule} aria-hidden="true" />
        <p className={styles.regionsIntro}>{t.regionsIntro}</p>
      </header>

      <div role="tablist" aria-label={t.regionsLabel} aria-orientation="horizontal" className={styles.chips} onKeyDown={onKeyDown}>
        {REGIONS.map((r, i) => (
          <button
            key={r.slug}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            id={tabId(i)}
            type="button"
            role="tab"
            aria-selected={i === selected}
            aria-controls={panelId}
            tabIndex={i === selected ? 0 : -1}
            className={styles.chip}
            onClick={() => select(i)}
            onPointerEnter={() => prefetch(r)}
            onFocus={() => prefetch(r)}>
            <span className={styles.chipNo} aria-hidden="true">
              {i + 1}
            </span>
            {r.title}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={panelId} aria-labelledby={tabId(selected)} className={styles.panelWrap}>
        <article key={region.slug} className={styles.panel}>
          <div className={clsx(styles.panelMedia, !region.scene && styles.panelMap)}>
            <img
              className={clsx('nv-img', styles.panelImg)}
              src={imgSrc}
              alt={fill(region.scene ? t.sceneAlt : t.mapAlt, {name: region.title})}
              width={region.scene ? 1600 : 1041}
              height={region.scene ? 650 : 705}
              decoding="async"
            />
          </div>
          <div className={styles.panelBody}>
            <p className={styles.kicker}>{fill(t.regionOf, {n: selected + 1})}</p>
            <h3 className={styles.panelTitle}>{region.title}</h3>
            <p className={styles.panelDesc}>{descriptions[region.slug]}</p>
            <dl className={styles.facts}>
              <div>
                <dt>{t.rooms}</dt>
                <dd>{region.rooms}</dd>
              </div>
              <div>
                <dt>{t.altars}</dt>
                <dd>{region.altars}</dd>
              </div>
              <div className={styles.factWide}>
                <dt>{t.keeper}</dt>
                <dd>
                  {region.keepers ? (
                    region.keepers.join(' · ')
                  ) : (
                    <>
                      <span aria-hidden="true">?</span>
                      <span className="nv-sr-only">{t.unknown}</span>
                    </>
                  )}
                </dd>
              </div>
            </dl>
            <Link className={clsx('nv-btn', styles.btn, styles.btnGhost, styles.explore)} to={`/bolgeler/${region.slug}`}>
              {t.explore}
              <span className={styles.arrow} aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
