import type { UseQueryResult } from "@tanstack/react-query";

import { LoadingLines } from "@/components/LoadingLines";

type LoadStatusProps = { query: UseQueryResult<string>; label: string };

export function LoadStatus({ query, label }: LoadStatusProps) {
  if (query.isFetching) {
    return (
      <div role="status" className="animate-delayed-in">
        <span className="sr-only">{label}</span>
        <LoadingLines />
      </div>
    );
  }

  if (query.isError) {
    return (
      <div role="alert" className="flex flex-wrap items-center gap-4">
        <p>{query.error.message}</p>
        <button
          type="button"
          className="quiet-button"
          onClick={() => void query.refetch()}
        >
          Try again
        </button>
      </div>
    );
  }

  return null;
}
