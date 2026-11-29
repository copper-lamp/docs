'use client';

import { useContext } from 'react';
import {
  SearchDialog, SearchDialogClose, SearchDialogContent, SearchDialogHeader,
  SearchDialogIcon, SearchDialogInput, SearchDialogList, SearchDialogOverlay, type SharedProps,
} from 'fumadocs-ui/components/dialog/search';
import { useStaticSearch } from 'fumadocs-core/search/client';
import { useI18n } from 'fumadocs-ui/contexts/i18n';
import { basePath, copy, defaultLocale } from '@/lib/site';
import { SearchAvailability } from './provider';

export default function StaticSearchDialog(props: SharedProps) {
  const searchable = useContext(SearchAvailability);
  const { locale } = useI18n();
  const language = locale === 'zh-CN' ? locale : defaultLocale;
  const t = copy[language];
  const search = useStaticSearch({ from: `${basePath}/search-index.json`, locale: language });

  return (
    <SearchDialog {...search} {...props}>
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput disabled={!searchable} />
          <SearchDialogClose />
        </SearchDialogHeader>
        {!searchable ? <p className="p-4 text-sm text-fd-muted-foreground" role="status">{t.searchEmpty}</p> : <SearchDialogList />}
      </SearchDialogContent>
    </SearchDialog>
  );
}
