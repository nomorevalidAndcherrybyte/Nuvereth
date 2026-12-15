import React, {useEffect, useState} from 'react';
import clsx from 'clsx';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {getStrings} from './NvHome/strings';

const STORAGE_KEY = 'nv-motion';

function readReduced() {
  return typeof document !== 'undefined' && document.documentElement.dataset.nvMotion === 'reduce';
}

/**
 * Üst menüdeki "Animasyonları azalt" düğmesi.
 * Basılıyken (aria-pressed=true) sitedeki tüm hareketler durur. Seçim tarayıcıda saklanır;
 * hiç seçim yapılmadıysa sistemin "hareketi azalt" ayarı geçerlidir.
 */
export default function MotionToggle({mobile, className}) {
  const {i18n} = useDocusaurusContext();
  const t = getStrings(i18n.currentLocale);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(readReduced());
    const sync = () => setReduced(readReduced());
    window.addEventListener('nv-motion-change', sync);
    return () => window.removeEventListener('nv-motion-change', sync);
  }, []);

  const toggle = () => {
    // Durumu sayfadan oku: aynı anda iki düğme (masaüstü ve mobil menü) olabilir.
    const isReduced = readReduced();
    const next = isReduced ? 'full' : 'reduce';
    document.documentElement.dataset.nvMotion = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {
      // Depolama kapalıysa tercih yalnızca bu sayfada geçerli olur.
    }
    setReduced(!isReduced);
    window.dispatchEvent(new Event('nv-motion-change'));
  };

  const icon = (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" className="nv-motion-icon">
      {/* Mum alevi; animasyonlar kapalıyken üstü çizili */}
      <path d="M12 3c-2.6 3.6-4.2 5.6-4.2 8.6a4.2 4.2 0 008.4 0C16.2 8.6 14.6 6.6 12 3z" />
      <path d="M10 21h4M12 16v5" />
      {reduced && <path className="nv-motion-slash" d="M4 4l16 16" />}
    </svg>
  );

  if (mobile) {
    return (
      <li className="menu__list-item">
        <button
          type="button"
          className={clsx('menu__link', 'nv-motion-toggle', 'nv-motion-toggle--mobile', className)}
          aria-pressed={reduced}
          onClick={toggle}>
          {icon}
          <span>{t.motion}</span>
        </button>
      </li>
    );
  }

  return (
    <button
      type="button"
      className={clsx('clean-btn', 'nv-motion-toggle', className)}
      aria-pressed={reduced}
      aria-label={t.motion}
      title={t.motion}
      onClick={toggle}>
      {icon}
    </button>
  );
}
