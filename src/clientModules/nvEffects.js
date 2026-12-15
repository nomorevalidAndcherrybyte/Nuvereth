/*
 * Site geneli "Mum Işığı" efektleri:
 *  - imleci takip eden mum ışığı (yalnızca fare/kalem kullanan cihazlarda, koyu temada)
 *  - sayfa değişince içeriğin bulanıktan netleşerek gelmesi
 *  - aşağı kaydırdıkça başlık, görsel ve tabloların belirmesi
 *  - üstte ince bir okuma çubuğu
 *  - ana sayfada, en üstteyken saydam menü
 *
 * Hepsi "hareketi azalt" tercihine uyar: sistem ayarı ya da üst menüdeki düğme
 * (html[data-nv-motion="reduce"]). Bu durumda hiçbir şey hareket etmez, içerik hemen görünür.
 */
import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

const root = () => document.documentElement;
const reduced = () => root().dataset.nvMotion === 'reduce';

/* ---------------- Mum ışığı imleç ---------------- */

let glow = null;
let glowX = 0;
let glowY = 0;
let glowFrame = 0;

function setupGlow() {
  if (glow || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  glow = document.createElement('div');
  glow.className = 'nv-glow';
  glow.setAttribute('aria-hidden', 'true');
  document.body.appendChild(glow);

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      glowX = e.clientX;
      glowY = e.clientY;
      if (glowFrame) return;
      glowFrame = requestAnimationFrame(() => {
        glowFrame = 0;
        glow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;
        glow.classList.add('nv-glow--on');
      });
    },
    {passive: true},
  );
  document.documentElement.addEventListener('pointerleave', () => glow.classList.remove('nv-glow--on'));
  window.addEventListener('blur', () => glow.classList.remove('nv-glow--on'));
}

/* ---------------- Okuma çubuğu ve saydam menü ---------------- */

let bar = null;
let scrollFrame = 0;

function updateScroll() {
  scrollFrame = 0;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const y = window.scrollY;
  if (bar) {
    const p = max > 200 ? Math.min(1, Math.max(0, y / max)) : 0;
    bar.style.transform = `scaleX(${p})`;
    bar.classList.toggle('nv-progress--on', p > 0.002);
  }
  root().classList.toggle('nv-at-top', y < 24);
}

function onScroll() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll);
}

function setupScroll() {
  if (bar) return;
  bar = document.createElement('div');
  bar.className = 'nv-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  window.addEventListener('scroll', onScroll, {passive: true});
  window.addEventListener('resize', onScroll, {passive: true});
}

/* ---------------- Kaydırınca belirme ---------------- */

const REVEAL_SELECTOR = [
  '.markdown > h2:not(.nv-h)',
  '.markdown > p > img',
  '.markdown > table',
  '.markdown > blockquote',
  '.markdown > .theme-admonition',
  '.markdown > .nv-reveal-me',
  'main .card',
].join(',');

let observer = null;

function setupReveal() {
  if (observer) observer.disconnect();
  observer = null;
  document.querySelectorAll('.nv-reveal').forEach((el) => el.classList.remove('nv-reveal', 'nv-in'));
  if (reduced() || typeof IntersectionObserver === 'undefined') return;

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('nv-in');
        observer.unobserve(entry.target);
      });
    },
    {rootMargin: '0px 0px -8% 0px', threshold: 0.08},
  );

  const viewport = window.innerHeight;
  document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
    // Zaten ekranda olanlar gizlenmez; yalnızca aşağıda kalanlar sırası gelince belirir.
    if (el.getBoundingClientRect().top < viewport * 0.92) return;
    el.classList.add('nv-reveal');
    observer.observe(el);
  });
}

/* ---------------- Sayfa geçişi ---------------- */

function enterPage() {
  if (reduced()) return;
  const article = document.querySelector('main article');
  // Ana sayfanın kendi giriş animasyonu var.
  if (!article || article.querySelector('.nv-hero')) return;
  article.classList.remove('nv-enter');
  // Yeniden başlatmak için bir kare bekle
  void article.offsetWidth;
  article.classList.add('nv-enter');
  article.addEventListener('animationend', () => article.classList.remove('nv-enter'), {once: true});
}

/* ---------------- Hareket tercihi ---------------- */

function syncMotion() {
  setupReveal();
}

if (ExecutionEnvironment.canUseDOM) {
  setupGlow();
  setupScroll();
  window.addEventListener('nv-motion-change', syncMotion);
  // Kullanıcı kendi tercihini seçmediyse sistem ayarındaki değişikliği izle.
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const onSystemChange = () => {
    let saved = null;
    try {
      saved = localStorage.getItem('nv-motion');
    } catch (e) {
      // gizli sekme vb.
    }
    if (saved) return;
    root().dataset.nvMotion = mq.matches ? 'reduce' : 'full';
    window.dispatchEvent(new Event('nv-motion-change'));
  };
  if (mq.addEventListener) mq.addEventListener('change', onSystemChange);
}

export function onRouteDidUpdate({location, previousLocation}) {
  if (!ExecutionEnvironment.canUseDOM) return;
  const changed = !previousLocation || previousLocation.pathname !== location.pathname;
  // React'in yeni sayfayı çizmesini bekle
  requestAnimationFrame(() => {
    if (changed && previousLocation) enterPage();
    if (changed) setupReveal();
    updateScroll();
  });
}
