'use client';

import { FullSearchTrigger } from 'fumadocs-ui/layouts/shared/slots/search-trigger';

/** Search trigger that sits in the reading sidebar, directly below the project switcher. */
export function SidebarSearch() {
  return (
    <FullSearchTrigger className="mb-1 w-full rounded-xl border-0 bg-fd-secondary/60 px-2.5 py-2 text-sm shadow-none" />
  );
}
