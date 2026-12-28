import { Search } from "lucide-react";
import Form from "next/form";

import { MAX_QUERY_LENGTH } from "@/lib/site";

type SearchFormProps = { query?: string; autoFocus?: boolean };

export function SearchForm({ query, autoFocus }: SearchFormProps) {
  return (
    <Form action="/" role="search" className="search-field">
      <button type="submit" aria-label="Search" className="text-secondary -m-2 p-2">
        <Search className="size-5" aria-hidden />
      </button>
      <input
        type="search"
        name="q"
        aria-label="Search the web"
        defaultValue={query}
        autoFocus={autoFocus}
        required
        maxLength={MAX_QUERY_LENGTH}
        autoComplete="off"
      />
    </Form>
  );
}
