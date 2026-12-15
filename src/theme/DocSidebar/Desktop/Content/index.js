import React, {useId, useMemo, useState} from 'react';
import Content from '@theme-original/DocSidebar/Desktop/Content';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {getStrings} from '@site/src/components/NvHome/strings';

// Büyük/küçük harf, şapka ve noktalı-noktasız i farkı gözetmeden karşılaştır.
function normalize(text, locale) {
  return String(text)
    .toLocaleLowerCase(locale)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ı/g, 'i');
}

// Aranan kelimeyi içeren sayfaları ve bölümleri bırakır; eşleşen bölümler açık gelir.
function filterItems(items, query, locale) {
  return items.flatMap((item) => {
    const matches = typeof item.label === 'string' && normalize(item.label, locale).includes(query);
    if (item.type === 'category') {
      const children = matches ? item.items : filterItems(item.items, query, locale);
      return matches || children.length ? [{...item, items: children, collapsed: false}] : [];
    }
    if (item.type === 'link') return matches ? [item] : [];
    return [];
  });
}

/** Masaüstü kenar menüsünün üstüne "Menüde ara" kutusunu ekler. */
export default function ContentWrapper(props) {
  const {i18n} = useDocusaurusContext();
  const t = getStrings(i18n.currentLocale);
  const id = useId();
  const [query, setQuery] = useState('');
  const q = normalize(query.trim(), i18n.currentLocale);
  const sidebar = useMemo(
    () => (q ? filterItems(props.sidebar, q, i18n.currentLocale) : props.sidebar),
    [props.sidebar, q, i18n.currentLocale],
  );

  return (
    <>
      <div className="nv-menu-filter" role="search">
        <label htmlFor={id} className="nv-sr-only">
          {t.menuFilter}
        </label>
        <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        <input
          id={id}
          type="search"
          value={query}
          placeholder={`${t.menuFilter}…`}
          autoComplete="off"
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') setQuery('');
          }}
        />
      </div>
      {q && sidebar.length === 0 && (
        <p className="nv-menu-empty" role="status">
          {t.menuEmpty}
        </p>
      )}
      {/* Arama başlayınca ya da bitince menü yeniden kurulur; böylece eşleşen bölümler açılır. */}
      <Content key={q ? 'filtered' : 'all'} {...props} sidebar={sidebar} />
    </>
  );
}
