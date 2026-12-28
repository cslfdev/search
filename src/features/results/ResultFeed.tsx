import { Result } from "@/features/document/Result";
import { penAt } from "@/lib/site";
import type { SearchResult } from "@/server/exa";

export function ResultFeed({ results }: { results: SearchResult[] }) {
  return (
    <ol className="feed">
      {results.map((result, index) => (
        <li key={result.url} data-pen={penAt(index)} className="feed-page">
          <Result result={result} />
        </li>
      ))}
    </ol>
  );
}
