"use client";

import { ChevronDown, ChevronUp } from "lucide-react";

import { Result } from "@/features/document/Result";
import { SourceIcon } from "@/features/document/SourceIcon";
import { usePager } from "@/features/results/usePager";
import { penAt } from "@/lib/site";
import { formatSite } from "@/lib/source";
import type { SearchResult } from "@/server/exa";

type ResultFeedProps = { query: string; results: SearchResult[] };

export function ResultFeed({ query, results }: ResultFeedProps) {
  const { feedRef, currentIndex, goTo } = usePager();

  return (
    <div className="relative h-full">
      <ol ref={feedRef} className="feed">
        {results.map((result, index) => (
          <li key={result.url} data-pen={penAt(index)} className="feed-page">
            <Result
              query={query}
              result={result}
              position={`${index + 1} of ${results.length}`}
            />
          </li>
        ))}
      </ol>

      <nav
        aria-label="Sources"
        className="sources-pane absolute inset-y-0 left-0 hidden w-(--sources-width) overflow-y-auto px-4 py-10 lg:block"
      >
        <ul className="space-y-1">
          {results.map((result, index) => (
            <li key={result.url} data-pen={penAt(index)}>
              <button
                type="button"
                aria-current={index === currentIndex ? "true" : undefined}
                onClick={() => goTo(index)}
                className="source-button"
              >
                <SourceIcon url={result.url} />
                <span className="min-w-0">
                  <span className="block truncate font-semibold">
                    {formatSite(result.url)}
                  </span>
                  <span className="source-title block truncate">{result.title}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="absolute right-0 bottom-0 flex h-(--bar-height) items-center gap-1 pr-4 lg:top-1/2 lg:bottom-auto lg:h-auto lg:w-(--tools-width) lg:-translate-y-1/2 lg:flex-col lg:gap-3 lg:pr-0">
        <button
          type="button"
          aria-label="Previous result"
          disabled={currentIndex === 0}
          onClick={() => goTo(currentIndex - 1)}
          className="page-button max-[22.4rem]:hidden"
        >
          <ChevronUp className="size-6" aria-hidden />
        </button>
        <button
          type="button"
          aria-label="Next result"
          disabled={currentIndex === results.length - 1}
          onClick={() => goTo(currentIndex + 1)}
          className="page-button"
        >
          <ChevronDown className="size-6" aria-hidden />
        </button>
      </div>
    </div>
  );
}
