import React from 'react';
import clsx from 'clsx';
import Category from '@theme-original/DocSidebarItem/Category';

/** Üst düzey bölümlere sayfa sayılarını bir sınıf olarak ekler (ör. nv-n6); sayı CSS ile gösterilir. */
export default function CategoryWrapper(props) {
  const {item, level} = props;
  if (level !== 1) return <Category {...props} />;
  const count = item.items.filter((child) => child.type !== 'html').length;
  return <Category {...props} item={{...item, className: clsx(item.className, `nv-n${Math.min(count, 30)}`)}} />;
}
