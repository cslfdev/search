import type { Metadata } from "next";
import { Suspense } from "react";

import { Home } from "@/features/home/Home";
import { ResultLoading } from "@/features/results/ResultLoading";
import { SearchResults } from "@/features/results/SearchResults";
import { SiteHeader } from "@/features/results/SiteHeader";
import { MAX_QUERY_LENGTH } from "@/lib/site";

type PageProps = { searchParams: Promise<{ q?: string | string[] }> };

async function readQuery(searchParams: PageProps["searchParams"]) {
  const { q } = await searchParams;
  const query = Array.isArray(q) ? q[0] : q;
  return query?.trim().slice(0, MAX_QUERY_LENGTH) ?? "";
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const query = await readQuery(searchParams);
  return query ? { title: query } : {};
}

export default async function SearchPage({ searchParams }: PageProps) {
  const query = await readQuery(searchParams);

  if (!query) return <Home />;

  return (
    <div className="flex h-dvh flex-col">
      <SiteHeader query={query} />
      <main className="relative min-h-0 flex-1">
        <h1 className="sr-only">Results for {query}</h1>
        <Suspense key={query} fallback={<ResultLoading />}>
          <SearchResults query={query} />
        </Suspense>
      </main>
    </div>
  );
}
