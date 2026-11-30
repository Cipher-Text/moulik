'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

/** Link that marks itself as the current section for assistive tech and styling. */
export function NavLink({
  href,
  className,
  lang,
  children,
}: {
  href: string;
  className?: string;
  lang?: string;
  children: ReactNode;
}) {
  const pathname = usePathname() ?? '';
  const normalize = (value: string) => (value.endsWith('/') ? value : `${value}/`);
  const current = normalize(pathname);
  const target = normalize(href);
  const isHome = /^\/[a-z]{2}\/$/.test(target);
  const active = isHome ? current === target : current.startsWith(target);
  return (
    <Link
      href={href}
      lang={lang}
      className={className}
      aria-current={active && !className?.includes('language-link') ? 'page' : undefined}
    >
      {children}
    </Link>
  );
}
