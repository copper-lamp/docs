'use client';

import dynamic from 'next/dynamic';
import { createContext, type ComponentProps, type ReactNode } from 'react';
import { RootProvider } from 'fumadocs-ui/provider/next';

const SearchDialog = dynamic(() => import('./search'), { ssr: false });
export const SearchAvailability = createContext(false);

export function Provider({ children, i18n, searchable }: {
  children: ReactNode;
  i18n: ComponentProps<typeof RootProvider>['i18n'];
  searchable: boolean;
}) {
  return (
    <SearchAvailability.Provider value={searchable}>
      <RootProvider i18n={i18n} search={{ SearchDialog }} theme={{ storageKey: 'copper-docs-theme', hotKey: false }}>
        {children}
      </RootProvider>
    </SearchAvailability.Provider>
  );
}
