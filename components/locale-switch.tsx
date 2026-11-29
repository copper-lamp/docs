'use client';

import Link from 'next/link';
import { createContext, useContext, type ReactNode } from 'react';
import type { LanguageSelectProps, LanguageSelectTextProps } from 'fumadocs-ui/layouts/shared/slots/language-select';

type LocaleSwitchValue = {
  /** Path of the same page in the other locale, already resolved to a published page. */
  href: string;
  /** Name of the other locale, shown in the trigger. */
  name: string;
  lang: string;
  hint?: string;
};

const LocaleSwitchContext = createContext<LocaleSwitchValue | null>(null);

export function LocaleSwitchProvider({ value, children }: { value: LocaleSwitchValue; children: ReactNode }) {
  return <LocaleSwitchContext.Provider value={value}>{children}</LocaleSwitchContext.Provider>;
}

/** Language trigger in the header; the site has one alternate locale, so the trigger is a direct link. */
export function LocaleSwitchLink({ className, children }: LanguageSelectProps) {
  const value = useContext(LocaleSwitchContext);
  if (!value) return null;
  return (
    <Link className={className} href={value.href} title={value.hint} aria-label={value.hint ?? value.name} lang={value.lang}>
      {children}
    </Link>
  );
}

export function LocaleSwitchText(_props: LanguageSelectTextProps) {
  const value = useContext(LocaleSwitchContext);
  if (!value) return null;
  return <span lang={value.lang}>{value.name}</span>;
}
