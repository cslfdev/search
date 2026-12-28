import { Notice } from "@/features/results/Notice";
import { ResultFeed } from "@/features/results/ResultFeed";
import { searchPath } from "@/lib/site";
import { ExaError, searchWeb } from "@/server/exa";

async function loadResults(query: string) {
  try {
    return { results: await searchWeb(query) };
  } catch (error) {
    if (error instanceof ExaError) return { failure: error.message };
    throw error;
  }
}

export async function SearchResults({ query }: { query: string }) {
  const { results, failure } = await loadResults(query);

  if (failure) {
    return (
      <Notice title={failure} isError>
        <a href={searchPath(query)} data-pen="pink" className="pen-button">
          Search again
        </a>
      </Notice>
    );
  }

  if (!results?.length) {
    return <Notice title={`No results for "${query}". Try different words.`} />;
  }

  return <ResultFeed query={query} results={results} />;
}
