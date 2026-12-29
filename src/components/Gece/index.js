import React, {useEffect, useRef, useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import oyun from '@site/src/data/oyun.json';
import {doldur, metin} from './strings';
import s from './styles.module.css';

/*
 * "Işığı sen getir": sayfalar karanlıktır, ziyaretçinin üstüne geldiği yer aydınlanır.
 *   Krallik   ana sayfadaki gece manzarası (bölgelerin pencereleri yanar)
 *   Bekciler  on bekçinin yan yana durduğu sahne
 *   Defter    bütün canavarlar, imleç bir mum gibi çevresini aydınlatır
 *   Bolge     bölgenin gece manzarası, odaları ve orada yaşayanlar
 *   Bekci     bir bekçinin sahnesi
 * Bölge, oda, canavar ve can bilgileri src/data/oyun.json içindedir (oyunun kendi verisi).
 */

const BOLGE = Object.fromEntries(oyun.bolgeler.map((b) => [b.slug, b]));
const BEKCI = Object.fromEntries(oyun.bekciler.map((b) => [b.slug, b]));

function useMetin() {
  const {i18n} = useDocusaurusContext();
  return metin(i18n.currentLocale);
}

function useKok() {
  return useBaseUrl('/').replace(/\/$/, '');
}

const yuzde = ([x, y, w, h]) => ({left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%`});

// "[ad](/adres)" bağlantılarını ve **kalın** yazıyı çözer (oda notları ve saldırılar için).
export function Yazi({children}) {
  const parca = String(children ?? '').split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g);
  return parca.map((p, i) => {
    const bag = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(p);
    if (bag) {
      return (
        <Link key={i} to={bag[2]}>
          {bag[1]}
        </Link>
      );
    }
    const kalin = /^\*\*([^*]+)\*\*$/.exec(p);
    return kalin ? <strong key={i}>{kalin[1]}</strong> : <React.Fragment key={i}>{p}</React.Fragment>;
  });
}

/* ------------------------------------------------------------------ */
/* Işıkları yanan manzara: ana sayfa ve bölge sayfaları ortak kullanır   */
/* ------------------------------------------------------------------ */

function Manzara({resim, alt, boy, isiklar, secili, gezilen, onSec, children, oncelik}) {
  const kok = useKok();
  const odak = isiklar[secili].alan;
  return (
    <div className={s.sahne} style={{aspectRatio: `1968 / ${boy}`, '--odak': odak[0] + odak[2] / 2}}>
      <img
        className={clsx('nv-img', s.zemin)}
        src={`${kok}/img/gece/${resim}.webp`}
        alt={alt}
        width={1968}
        height={boy}
        fetchPriority={oncelik ? 'high' : undefined}
        decoding="async"
      />
      {isiklar.map((l, i) => (
        <img
          key={l.resim}
          className={clsx('nv-img', s.isik)}
          src={`${kok}/img/gece/${l.resim}.webp`}
          alt=""
          decoding="async"
          style={{...yuzde(l.yer), opacity: i === secili ? 1 : gezilen.has(i) ? 0.42 : 0}}
        />
      ))}
      <div className={s.perde} aria-hidden="true" />
      {children}
      {/* Büyük yapılar altta, küçükler üstte kalsın ki hepsine dokunulabilsin */}
      {isiklar
        .map((l, i) => [l, i])
        .sort(([a], [b]) => b.alan[2] * b.alan[3] - a.alan[2] * a.alan[3])
        .map(([l, i]) => (
          <button
            key={l.resim}
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            className={s.yer}
            style={yuzde(l.alan)}
            onPointerEnter={() => onSec(i)}
            onClick={() => onSec(i)}
          />
        ))}
    </div>
  );
}

function useIsik(ilk) {
  const [secili, setSecili] = useState(ilk);
  const [gezilen, setGezilen] = useState(() => new Set([ilk]));
  const sec = (i) => {
    setSecili(i);
    setGezilen((g) => (g.has(i) ? g : new Set(g).add(i)));
  };
  return [secili, gezilen, sec];
}

/* ------------------------------------------------------------------ */
/* Ana sayfa: krallığın gece manzarası                                   */
/* ------------------------------------------------------------------ */

const KRALLIK = [
  ['nave', [2.1, 55.5, 25.5, 29.4], [3.6, 56, 22.4, 23]],
  ['lanternrest', [2.8, 50.7, 12.3, 38.2], [3.6, 46, 12, 10]],
  ['market', [26.1, 64.9, 19.9, 12.7], [26.4, 64, 18, 14]],
  ['cistern', [5.6, 77.6, 16.6, 20.7], [5.6, 80, 17, 17]],
  ['belfry', [32.5, 30.8, 10.3, 69.2], [33, 18, 9, 46]],
  ['bellfounder', [44.1, 50.2, 10.6, 39.0], [45, 50, 9.5, 28]],
  ['gardens', [55.7, 61.0, 12.4, 19.6], [56, 60, 11.5, 18]],
  ['archive', [69.5, 44.2, 9.5, 49.9], [69.5, 42, 9.5, 22]],
  ['deep', [82.8, 49.7, 17.2, 39.9], [84, 46, 16, 32]],
].map(([r, yer, alan]) => ({resim: `k-${r}`, yer, alan}));

export function Krallik({sozler}) {
  const t = useMetin();
  const kok = useKok();
  const [secili, gezilen, sec] = useIsik(0);
  const b = oyun.bolgeler[secili];
  const altar = b.odalar.filter((o) => o.tur === 'altar').length;
  const bekciler = b.bekciler.map((k) => BEKCI[k].ad).join(', ') || '?';

  return (
    <section className={clsx('nv-hero', 'nv-gece', s.gece, s.krallik)} aria-label={t.regions}>
      <div className={s.cerceve}>
        <Manzara
          resim="krallik"
          boy={1240}
          alt={t.kingdomAlt}
          isiklar={KRALLIK}
          secili={secili}
          gezilen={gezilen}
          onSec={sec}
          oncelik>
          <div className={s.iskele} aria-hidden="true">
            <span className={s.hale} />
            <img className={clsx('nv-img', s.iskeleTas)} src={`${kok}/img/gece/iskele.webp`} alt="" decoding="async" />
            <img className={clsx('nv-img', s.wickling)} src={`${kok}/img/gece/wickling.webp`} alt="" decoding="async" />
          </div>
        </Manzara>
        <h1 className={s.logo}>
          <img className="nv-img" src={`${kok}/img/marka/logo.webp`} alt="Nuvereth Wiki" width={720} height={230} />
        </h1>
        <div key={b.slug} className={clsx(s.bilgi, s.gel)}>
          <p className={s.ust}>{doldur(t.region, {n: secili + 1})}</p>
          <h2 className={clsx('nv-h', s.ad)}>{b.ad}</h2>
          <p className={s.soz}>{sozler[b.slug]}</p>
          <p className={s.sayilar}>
            <span>{doldur(t.rooms, {n: b.odalar.length})}</span>
            <span>{doldur(t.altars, {n: altar})}</span>
            <span>{doldur(t.keeper, {ad: bekciler})}</span>
            <Link className={clsx('nv-btn', s.git)} to={`/bolgeler/${b.slug}`}>
              {t.enter}
            </Link>
          </p>
        </div>
      </div>
      <nav className={clsx(s.dar, s.serit)} aria-label={t.regions}>
        {oyun.bolgeler.map((r, i) => (
          <Link
            key={r.slug}
            to={`/bolgeler/${r.slug}`}
            className={clsx('nv-btn', s.durak, i === secili && s.durakOn, gezilen.has(i) && s.durakGezildi)}
            onPointerEnter={() => sec(i)}
            onFocus={() => sec(i)}>
            {r.ad.replace(/^The /, '')}
          </Link>
        ))}
      </nav>
    </section>
  );
}

/** Ana sayfadaki kısa yollar. */
export function Kapilar({kapilar}) {
  return (
    <nav className={clsx('nv-wide', s.dar, s.kapilar)}>
      {kapilar.map(([ad, yazi, yol]) => (
        <Link key={yol} to={yol} className={clsx('nv-btn', s.kapi)}>
          <span className={s.kapiAd}>{ad}</span>
          <span className={s.kapiYazi}>{yazi}</span>
        </Link>
      ))}
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* On bekçi                                                              */
/* ------------------------------------------------------------------ */

// [kimlik, sol %, alt %, yükseklik %, en/boy]; sıra: arkadan öne
const SAHNE = [
  ['FirstCandleBoss', 43.4, 38, 62, 428 / 612],
  ['ArchivistBoss', 73, 18, 78, 584 / 620],
  ['WaxwrightBoss', 24.6, 16, 66, 528 / 632],
  ['BellwardenBoss', 61, 16, 72, 288 / 632],
  ['BellfounderBoss', 34.5, 13, 68, 960 / 636],
  ['CenserTrio', 0, 12, 54, 716 / 572],
  ['WickmotherBoss', 71.5, 2, 60, 276 / 616],
  ['MournerBoss', 58.5, 1, 58, 376 / 636],
  ['LamplighterBoss', 30.5, 0, 54, 428 / 636],
  ['ChandlerBoss', 14.5, 1, 48, 732 / 640],
];

export function Bekciler({unvanlar, baslik}) {
  const t = useMetin();
  const kok = useKok();
  const [secili, setSecili] = useState('ArchivistBoss');
  const b = oyun.bekciler.find((k) => k.id === secili);
  const sec = (id) => setSecili(id);
  return (
    <section className={clsx('nv-wide', s.dar, s.bekciler)} aria-label={t.keepersHeading}>
      {baslik && <h2 className={clsx('nv-h', s.ortaBaslik)}>{t.keepersHeading}</h2>}
      <div className={s.dizi}>
        <div className={s.diziIsik} aria-hidden="true" />
        {SAHNE.map(([id, x, y, h, oran]) => {
          const k = oyun.bekciler.find((q) => q.id === id);
          const stil = {left: `${x}%`, bottom: `${y}%`, height: `${h}%`, width: `${((h / 100) * 430 * oran * 100) / 1168}%`};
          const resim = <img className="nv-img" src={`${kok}/img/defter/${id.toLowerCase()}.webp`} alt="" decoding="async" loading="lazy" />;
          const ortak = {
            className: clsx('nv-btn', s.figur, id === secili && s.figurOn, !k && s.figurSon),
            style: stil,
            onPointerEnter: () => sec(id),
            onFocus: () => sec(id),
          };
          return k ? (
            <Link key={id} to={`/dusmanlar/bekciler/${k.slug}`} aria-label={k.ad} {...ortak}>
              {resim}
            </Link>
          ) : (
            <button key={id} type="button" aria-label={t.lastKeeper} {...ortak}>
              {resim}
            </button>
          );
        })}
      </div>
      <div key={secili} className={clsx(s.kunye, s.gel)}>
        <p className={s.kunyeAd}>{b ? b.ad : t.lastKeeper}</p>
        <p className={s.kunyeAlt}>{b ? `${unvanlar[b.slug]} · ${doldur(t.hp, {n: b.can})}` : t.lastKeeperNote}</p>
        <p className={s.kunyeGit}>
          {b && (
            <Link className={clsx('nv-btn', s.git)} to={`/dusmanlar/bekciler/${b.slug}`}>
              {t.openPage}
            </Link>
          )}
        </p>
      </div>
    </section>
  );
}

/** "Bekçiler" sayfası: sahne ve altında hepsinin künyesi. */
export function BekcilerSayfa({baslik, soz, unvanlar, children}) {
  const t = useMetin();
  const kok = useKok();
  return (
    <div className={clsx('nv-gece', s.gece, s.bekcilerSayfa)}>
      <header className={clsx(s.dar, s.sayfaBas)}>
        <h1 className={clsx('nv-h', s.buyukAd)}>{baslik}</h1>
        <p className={s.soz}>{soz}</p>
      </header>
      <div className={s.dar}>
        <Bekciler unvanlar={unvanlar} />
      </div>
      <ul className={clsx(s.dar, s.sakinler, s.kunyeler)}>
        {oyun.bekciler.map((k) => {
          const b = BOLGE[k.bolge];
          const oda = b.odalar.filter((o) => o.tur === 'bekci')[b.bekciler.indexOf(k.slug)];
          return (
            <li key={k.slug}>
              <Link className={clsx('nv-btn', s.sakin, s.sakinBekci)} to={`/dusmanlar/bekciler/${k.slug}`}>
                <span className={s.sakinResim}>
                  <img className="nv-img" src={`${kok}/img/defter/${k.id.toLowerCase()}.webp`} alt="" loading="lazy" decoding="async" />
                </span>
                <span className={s.sakinAd}>{k.ad}</span>
              </Link>
              <p>
                {b.ad}, {oda.ad}
              </p>
              <p>{doldur(t.hp, {n: k.can})}</p>
            </li>
          );
        })}
      </ul>
      <div className={clsx(s.dar, s.govde)}>{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Canavar defteri                                                       */
/* ------------------------------------------------------------------ */

const ASILI = new Set(['Dripling', 'Ropewalker']);

export function Defter({veri}) {
  const t = useMetin();
  const kok = useKok();
  const {hash} = useLocation();
  const ust = useRef(null);
  const izgara = useRef(null);
  const adresler = useBrokenLinks();
  veri.forEach((q) => adresler.collectAnchor(q.k));
  const [secili, setSecili] = useState('WickCrow');
  const [bolge, setBolge] = useState('');

  const kart = (c) => (c.tur === 'son' ? {...c, ad: t.unknown, soz: [t.unknownNote], zayif: [t.unknownWeak]} : c);
  const liste = veri.filter((c) => !bolge || c.bolge === bolge).map(kart);
  const c = kart(veri.find((q) => q.id === secili));
  const i = Math.max(0, liste.findIndex((q) => q.id === secili));
  const onceki = liste[(i + liste.length - 1) % liste.length];
  const sonraki = liste[(i + 1) % liste.length];

  const sec = (id, yukari) => {
    setSecili(id);
    const k = veri.find((q) => q.id === id).k;
    window.history.replaceState(window.history.state, '', `#${k}`);
    if (yukari && ust.current && ust.current.getBoundingClientRect().top < 0) {
      const sakin = document.documentElement.dataset.nvMotion === 'reduce';
      ust.current.scrollIntoView({behavior: sakin ? 'auto' : 'smooth', block: 'start'});
    }
  };

  // Başka bir sayfadan "#ropewalker" gibi bir adresle gelindiyse o canavar açılır.
  useEffect(() => {
    const q = veri.find((v) => `#${v.k}` === decodeURIComponent(hash));
    if (!q) return undefined;
    setSecili(q.id);
    setBolge('');
    const z = setTimeout(() => ust.current?.scrollIntoView({block: 'start'}), 60);
    return () => clearTimeout(z);
  }, [hash, veri]);

  // İmleç bir mumdur: ızgaranın o çevresi aydınlanır.
  const mum = (e) => {
    const el = izgara.current;
    if (!el || e.pointerType === 'touch') return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--x', `${e.clientX - r.left}px`);
    el.style.setProperty('--y', `${e.clientY - r.top}px`);
  };

  const hucreler = (ayna) =>
    liste.map((q) => {
      const ic = (
        <>
          <img
            className={clsx('nv-img', q.tur === 'son' && s.golge)}
            src={`${kok}/img/defter/${q.id.toLowerCase()}.webp`}
            alt=""
            decoding="async"
            loading="lazy"
          />
          <span>{q.ad}</span>
        </>
      );
      return ayna ? (
        <div key={q.id} className={s.hucre}>
          {ic}
        </div>
      ) : (
        <button key={q.id} id={q.k} type="button" className={s.hucre} aria-pressed={q.id === secili} onClick={() => sec(q.id, true)}>
          {ic}
        </button>
      );
    });

  return (
    <section className={clsx('nv-gece', s.gece, s.defter)}>
      <div ref={ust} className={clsx(s.dar, s.sayfa)} aria-live="polite">
        <div className={s.kemer}>
          <img key={c.bolge} className={clsx('nv-img', s.kemerResim, s.belir)} src={`${kok}/img/kemer/${BOLGE[c.bolge].kemer}.webp`} alt="" width={1024} height={1256} />
          <img
            key={c.id}
            className={clsx('nv-img', s.portre, s.gel, ASILI.has(c.id) && s.asili, c.tur === 'son' && s.golge)}
            src={`${kok}/img/defter/${c.id.toLowerCase()}.webp`}
            alt={c.ad}
          />
        </div>
        <div key={c.id} className={clsx(s.anlat, s.gel)}>
          <p className={s.ust}>
            <Link to={`/bolgeler/${c.bolge}`}>{BOLGE[c.bolge].ad}</Link>
            {c.tur && ` · ${t.keeperTag}`}
          </p>
          <h1 className={clsx('nv-h', s.buyukAd)}>{c.ad}</h1>
          <p className={s.hikaye}>{c.soz.join(' ')}</p>
          <div className={s.zayif}>
            <h2 className={clsx('nv-h', s.kucukBaslik)}>{t.howTo}</h2>
            <p>{c.zayif.join(' ')}</p>
          </div>
          {c.tur === 'bekci' && (
            <Link className={clsx('nv-btn', s.git)} to={`/dusmanlar/bekciler/${oyun.bekciler.find((k) => k.id === c.id).slug}`}>
              {t.openPage}
            </Link>
          )}
          <p className={s.cevir}>
            <button type="button" onClick={() => sec(onceki.id)}>
              ← {onceki.ad}
            </button>
            <button type="button" onClick={() => sec(sonraki.id)}>
              {sonraki.ad} →
            </button>
          </p>
        </div>
      </div>

      <div className={s.dar}>
        <div role="group" aria-label={t.filter} className={s.suzgec}>
          {['', ...oyun.bolgeler.map((b) => b.slug)].map((b) => (
            <button
              key={b}
              type="button"
              aria-pressed={b === bolge}
              onClick={() => {
                setBolge(b);
                if (b) sec(veri.find((q) => q.bolge === b).id);
              }}>
              {b ? BOLGE[b].ad.replace(/^The /, '') : t.all}
            </button>
          ))}
        </div>
        <div className={s.mum} onPointerMove={mum} role="group" aria-label={t.creatures}>
          <div ref={izgara} className={s.kat}>
            <div className={s.mumHale} aria-hidden="true" />
            <div className={clsx(s.izgara, s.karanlik)}>{hucreler(false)}</div>
            <div className={clsx(s.izgara, s.aydinlik)} aria-hidden="true">
              {hucreler(true)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Defterin yazı hâli: arama dizini, ekran okuyucular ve hızlı okumak isteyenler için. */
export function DefterListe({veri}) {
  const t = useMetin();
  return (
    <details className={clsx(s.dar, s.yaziHali)}>
      <summary>{t.listAll}</summary>
      <div className={s.yaziListe}>
        {veri
          .filter((c) => c.tur !== 'son')
          .map((c) => (
            <section key={c.id}>
              <h2 className="nv-h">
                {c.ad}
                <a className="hash-link" href={`#${c.k}`} aria-label={c.ad} />
              </h2>
              <p>{c.soz.join(' ')}</p>
              <p>
                <strong>{t.howTo}</strong> {c.zayif.join(' ')}
              </p>
            </section>
          ))}
      </div>
    </details>
  );
}

/* ------------------------------------------------------------------ */
/* Bölge sayfası                                                         */
/* ------------------------------------------------------------------ */

// Ay, adın yazıldığı yere denk geliyorsa başlık ayın altına iner.
const BASLIK_YERI = {'bellfounders-hall': '23%', 'unlit-archive': '23%'};

const BUYUK = {BellfounderBoss: 1.25, CenserTrio: 1.2, ChandlerBoss: 1.1};

export function Bolge({slug, soz, notlar = {}, baglantilar, veri, children}) {
  const t = useMetin();
  const kok = useKok();
  const b = BOLGE[slug];
  const sira = oyun.bolgeler.indexOf(b);
  const bas = b.odalar.findIndex((o) => o.tur === 'altar');
  const [secili, gezilen, sec] = useIsik(Math.max(0, bas));
  const o = b.odalar[secili];
  const ad = (id) => veri.find((v) => v.id === id);
  const isiklar = b.odalar.map((q, i) => ({resim: `${slug}-${String(i + 1).padStart(2, '0')}`, yer: q.l, alan: q.a}));
  const odaBekcisi = b.bekciler.map((k) => BEKCI[k]);
  const bekcininOdasi = (i) => {
    const bekciOdalari = b.odalar.map((q, k) => (q.tur === 'bekci' ? k : -1)).filter((k) => k >= 0);
    return odaBekcisi[bekciOdalari.indexOf(i)];
  };
  const tur = {altar: 'Altar', vigil: 'Vigil Flame', bekci: t.keeperTag};
  const kimler =
    o.tur === 'bekci'
      ? [bekcininOdasi(secili)].map((k) => (k ? <Link key="k" to={`/dusmanlar/bekciler/${k.slug}`}>{k.ad}</Link> : '?'))
      : o.canavar.map((id) => (
          <Link key={id} to={`/dusmanlar/karanligin-sakinleri#${ad(id).k}`}>
            {ad(id).ad}
          </Link>
        ));
  const onceki = oyun.bolgeler[sira - 1];
  const sonraki = oyun.bolgeler[sira + 1];
  const sahne = [...b.yasayanlar.map((id) => ({...ad(id)})), ...odaBekcisi.map((k) => ({...ad(k.id), slug: k.slug}))];

  return (
    <div className={clsx('nv-gece', s.gece, s.bolge)}>
      <div className={s.cerceve}>
        <Manzara resim={slug} boy={1290} alt={doldur(t.regionAlt, {ad: b.ad})} isiklar={isiklar} secili={secili} gezilen={gezilen} onSec={sec} oncelik />
        <header className={s.bolgeBas} style={{'--bas': BASLIK_YERI[slug]}}>
          <p className={s.ust}>{doldur(t.region, {n: sira + 1})}</p>
          <h1 className={clsx('nv-h', s.buyukAd)}>{b.ad}</h1>
          <p className={s.soz}>{soz}</p>
        </header>
      </div>

      <section className={clsx(s.dar, s.odalar)} aria-label={t.roomsLabel}>
        <div key={secili} className={clsx(s.odaBilgi, s.gel)} aria-live="polite">
          <p className={s.odaAd}>{o.ad}</p>
          <p className={s.odaNot}>
            {notlar[secili + 1] && (
              <span>
                <Yazi>{notlar[secili + 1]}</Yazi>
              </span>
            )}
            <span>
              {kimler.length
                ? doldur(t.here, {ad: '\u0000'})
                    .split('\u0000')
                    .flatMap((p, i) => (i ? [...kimler.flatMap((k, j) => (j ? [', ', k] : [k])), p] : [p]))
                : t.empty}
            </span>
          </p>
        </div>
        <ol className={s.serit}>
          {b.odalar.map((q, i) => (
            <li key={q.ad}>
              <button
                type="button"
                className={clsx(s.durak, i === secili && s.durakOn, gezilen.has(i) && s.durakGezildi)}
                aria-pressed={i === secili}
                onPointerEnter={(e) => e.pointerType !== 'touch' && sec(i)}
                onFocus={() => sec(i)}
                onClick={() => sec(i)}>
                <span>
                  <i>{i + 1}</i> {q.ad}
                </span>
                {q.tur && <em>{tur[q.tur]}</em>}
              </button>
            </li>
          ))}
        </ol>
      </section>

      <section className={s.dar} aria-labelledby="yasayanlar">
        <h2 id="yasayanlar" className={clsx('nv-h', s.baslik)}>
          {t.livesHere}
        </h2>
        <ul className={s.sakinler}>
          {sahne.map((q) => (
            <li key={q.id}>
              <Link className={clsx('nv-btn', s.sakin, ASILI.has(q.id) && s.sakinAsili, q.slug && s.sakinBekci)} to={q.slug ? `/dusmanlar/bekciler/${q.slug}` : `/dusmanlar/karanligin-sakinleri#${q.k}`}>
                <span className={s.sakinResim}>
                  <img className="nv-img" src={`${kok}/img/defter/${q.id.toLowerCase()}.webp`} alt="" loading="lazy" decoding="async" style={BUYUK[q.id] ? {'--b': BUYUK[q.id]} : undefined} />
                </span>
                <span className={s.sakinAd}>{q.ad}</span>
              </Link>
              <p>{q.zayif[0]}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className={clsx(s.dar, s.govde)}>{children}</div>

      <nav className={clsx(s.dar, s.devam)}>
        {baglantilar && (
          <p>
            <span>{t.leadsTo}</span> <Yazi>{baglantilar}</Yazi>
          </p>
        )}
        <div>
          {onceki && (
            <Link className="nv-btn" to={`/bolgeler/${onceki.slug}`}>
              <small>{t.prevRegion}</small>← {onceki.ad}
            </Link>
          )}
          {sonraki && (
            <Link className={clsx('nv-btn', s.sag)} to={`/bolgeler/${sonraki.slug}`}>
              <small>{t.nextRegion}</small>
              {sonraki.ad} →
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Bekçi sayfası                                                         */
/* ------------------------------------------------------------------ */

const SUZULEN = new Set(['ArchivistBoss']);

export function Bekci({slug, unvan, bilgiler = [], giris, saldirilar, filmler = [], veri, children}) {
  const t = useMetin();
  const kok = useKok();
  const [secili, setSecili] = useState(0);
  const b = BEKCI[slug];
  const c = veri.find((v) => v.id === b.id);
  const bolge = BOLGE[b.bolge];
  const sira = oyun.bekciler.indexOf(b);
  const onceki = oyun.bekciler[sira - 1];
  const sonraki = oyun.bekciler[sira + 1];
  const film = filmler[secili];
  return (
    <div className={clsx('nv-gece', s.gece, s.bekciSayfa)}>
      <header className={s.salon}>
        <img className={clsx('nv-img', s.salonResim)} src={`${kok}/img/gece/salon-${bolge.kemer}.webp`} alt="" fetchPriority="high" decoding="async" />
        <div className={s.salonPerde} aria-hidden="true" />
        <div className={s.salonZemin} aria-hidden="true" />
        <img className={clsx('nv-img', s.salonMum)} src={`${kok}/img/gece/wickling.webp`} alt="" aria-hidden="true" />
        <img className={clsx('nv-img', s.dev, SUZULEN.has(b.id) && s.suzul, b.id === 'BellfounderBoss' && s.genis, b.id === 'CenserTrio' && s.genis)} src={`${kok}/img/defter/${b.id.toLowerCase()}.webp`} alt={b.ad} />
        <div className={clsx(s.salonYazi)}>
          <p className={s.ust}>
            {t.keeperTag} · <Link to={`/bolgeler/${b.bolge}`}>{bolge.ad}</Link>
          </p>
          <h1 className={clsx('nv-h', s.devAd)}>{b.ad}</h1>
          <p className={s.soz}>{unvan}</p>
          <div className={s.can}>
            <span className={clsx(s.canCubuk, b.id === 'CenserTrio' && s.canUc, b.yari && s.canIki)} aria-hidden="true">
              <i />
            </span>
            <p>
              <span>{doldur(t.hp, {n: b.can})}</span>
              {b.yari && <span>{doldur(t.secondHalf, {n: b.yari})}</span>}
            </p>
          </div>
          <dl className={s.kisa}>
            {bilgiler.map(([ad, deger]) => (
              <div key={ad}>
                <dt>{ad}</dt>
                <dd>{deger}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <section className={s.dar} aria-labelledby="saldirilar">
        <h2 id="saldirilar" className={clsx('nv-h', s.baslik)}>
          {t.attacks}
        </h2>
        {giris && (
          <p className={s.giris}>
            <Yazi>{giris}</Yazi>
          </p>
        )}
        {film && <img key={film} className={clsx('nv-img', s.film, s.belir)} src={`${kok}/img/bekci/film/${film}.webp`} alt={doldur(t.filmAlt, {ad: b.ad, saldiri: saldirilar[secili][0]})} width={1040} height={560} />}
        <ul className={s.saldirilar}>
          {saldirilar.map(([ad, yazi], i) => {
            const ic = (
              <>
                <h3 className={clsx('nv-h', s.saldiriAd)}>
                  {filmler[i] ? (
                    <button type="button" aria-pressed={i === secili} onClick={() => setSecili(i)}>
                      {ad}
                    </button>
                  ) : (
                    ad
                  )}
                </h3>
                <p>
                  <Yazi>{yazi}</Yazi>
                </p>
              </>
            );
            return (
              <li key={ad} className={clsx(filmler[i] && i === secili && s.saldiriOn, filmler[i] && s.saldiriFilm)} onPointerEnter={filmler[i] ? () => setSecili(i) : undefined}>
                {ic}
              </li>
            );
          })}
        </ul>
      </section>

      <div className={clsx(s.dar, s.govde)}>{children}</div>

      <p className={clsx(s.dar, s.agit)}>{c.soz.join(' ')}</p>

      <nav className={clsx(s.dar, s.devam)}>
        <div>
          {onceki && (
            <Link className="nv-btn" to={`/dusmanlar/bekciler/${onceki.slug}`}>
              <small>{t.prevKeeper}</small>← {onceki.ad}
            </Link>
          )}
          {sonraki && (
            <Link className={clsx('nv-btn', s.sag)} to={`/dusmanlar/bekciler/${sonraki.slug}`}>
              <small>{t.nextKeeper}</small>
              {sonraki.ad} →
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}
