import Link from "next/link";

import { SearchForm } from "@/components/SearchForm";
import { Wordmark } from "@/components/Wordmark";
import { APP_NAME } from "@/lib/site";

export function SiteHeader({ query }: { query: string }) {
  return (
    <header className="stage shrink-0">
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center py-3 pl-5 sm:pl-8 lg:grid-cols-(--page-columns) lg:pl-0">
        <Link
          href="/"
          aria-label={`${APP_NAME} home`}
          className="justify-self-start lg:ml-6"
        >
          <Wordmark size="small" />
        </Link>
        <div className="page-column">
          <SearchForm key={query} query={query} />
        </div>
      </div>
    </header>
  );
}
