import React, {useId, useState} from 'react';
import clsx from 'clsx';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {getStrings} from './NvHome/strings';

/**
 * Spoiler perdesi. Markdown'da şöyle kullanılır:
 *
 *   :::spoiler[Son bekçi]
 *   Gizli içerik
 *   :::
 *
 * İçerik bulanık durur; düğmeye basınca açılır. Kapalıyken ekran okuyucular ve klavye içeriğe girmez.
 */
export default function Spoiler({title, children}) {
  const {i18n} = useDocusaurusContext();
  const t = getStrings(i18n.currentLocale);
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={clsx('nv-spoiler', open && 'nv-spoiler--open')}>
      <button type="button" className="nv-spoiler__toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <span className="nv-spoiler__badge">{t.spoiler}</span>
        <span className="nv-spoiler__title">{title || t.spoilerDefault}</span>
        <span className="nv-spoiler__hint">{open ? t.spoilerHide : t.spoilerShow}</span>
      </button>
      <div id={id} className="nv-spoiler__body" inert={!open} aria-hidden={!open}>
        {children}
      </div>
    </div>
  );
}
