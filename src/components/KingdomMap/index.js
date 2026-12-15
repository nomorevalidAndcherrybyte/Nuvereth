import React, {useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useHistory} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {getStrings} from '../NvHome/strings';
import styles from './styles.module.css';

// Haritanın piksel boyutu ve bölgelerin üstündeki tıklanabilir alanlar (x, y, genişlik, yükseklik).
// Bazı bölgeler sayfanın kenarında kesilip alttaki şeritte devam ettiği için birden fazla alanı var.
const W = 1041;
const H = 1015;
const AREAS = [
  {slug: 'drowned-nave', title: 'The Drowned Nave', rects: [[30, 148, 718, 80]]},
  {slug: 'lanternrest', title: 'Lanternrest', rects: [[62, 16, 370, 128], [33, 100, 32, 98]]},
  {slug: 'tallow-market', title: 'Tallow Market', rects: [[838, 198, 203, 48], [1006, 135, 35, 70], [8, 541, 204, 132]]},
  {slug: 'weeping-cistern', title: 'The Weeping Cistern', rects: [[216, 250, 372, 78]]},
  {slug: 'silent-belfry', title: 'The Silent Belfry', rects: [[775, 60, 266, 58], [746, 84, 40, 142], [8, 448, 290, 94]]},
  {slug: 'bellfounders-hall', title: "Bellfounder's Hall", rects: [[585, 314, 456, 74], [8, 698, 248, 120]]},
  {slug: 'candle-gardens', title: 'The Candle Gardens', rects: [[255, 558, 470, 128], [226, 668, 32, 74]]},
  {slug: 'unlit-archive', title: 'The Unlit Archive', rects: [[720, 496, 321, 92], [8, 888, 327, 74]]},
  {slug: 'wickless-deep', title: 'The Wickless Deep', rects: [[309, 914, 596, 98]]},
];

function Area({area, index, active, onActive, onLeave}) {
  const history = useHistory();
  const href = useBaseUrl(`/bolgeler/${area.slug}`);
  return (
    <a
      href={href}
      className={clsx(styles.area, active && styles.active)}
      aria-label={`${index + 1}. ${area.title}`}
      onMouseEnter={onActive}
      onMouseLeave={onLeave}
      onFocus={onActive}
      onBlur={onLeave}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        history.push(href);
      }}>
      {area.rects.map(([x, y, w, h]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="6" />
      ))}
    </a>
  );
}

/** Krallık haritası: bir bölgenin üstüne gelince parlar, tıklayınca o bölgenin sayfası açılır. */
export default function KingdomMap({alt}) {
  const {i18n} = useDocusaurusContext();
  const t = getStrings(i18n.currentLocale);
  const src = useBaseUrl('/img/harita/kingdom.webp');
  const [active, setActive] = useState(null);
  const current = AREAS.find((a) => a.slug === active);

  return (
    <figure className={clsx('nv-wide', styles.figure)}>
      <div className={clsx(styles.map, active && styles.hasActive)}>
        <img className={clsx('nv-img', styles.image)} src={src} alt={alt} width={W} height={H} loading="lazy" decoding="async" />
        <svg className={styles.overlay} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="group" aria-label={t.regionsLabel}>
          {AREAS.map((area, i) => (
            <Area
              key={area.slug}
              area={area}
              index={i}
              active={active === area.slug}
              onActive={() => setActive(area.slug)}
              onLeave={() => setActive((s) => (s === area.slug ? null : s))}
            />
          ))}
        </svg>
        {current && (
          <span
            className={styles.tip}
            aria-hidden="true"
            style={{left: `${(current.rects[0][0] / W) * 100}%`, top: `${(current.rects[0][1] / H) * 100}%`}}>
            <b>{AREAS.indexOf(current) + 1}</b> {current.title}
          </span>
        )}
      </div>
      <ol className={styles.legend} aria-label={t.regionsLabel}>
        {AREAS.map((area, i) => (
          <li key={area.slug}>
            <Link
              to={`/bolgeler/${area.slug}`}
              className={clsx('nv-btn', styles.chip, active === area.slug && styles.chipOn)}
              onMouseEnter={() => setActive(area.slug)}
              onMouseLeave={() => setActive((s) => (s === area.slug ? null : s))}
              onFocus={() => setActive(area.slug)}
              onBlur={() => setActive((s) => (s === area.slug ? null : s))}>
              <span className={styles.no} aria-hidden="true">
                {i + 1}
              </span>
              {area.title}
            </Link>
          </li>
        ))}
      </ol>
    </figure>
  );
}
