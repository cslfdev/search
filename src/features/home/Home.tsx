import Link from "next/link";

import { SearchForm } from "@/components/SearchForm";
import { Wordmark } from "@/components/Wordmark";
import { searchPath, type Pen } from "@/lib/site";

const EXAMPLES: { query: string; pen: Pen }[] = [
  { query: "How do I descale an espresso machine?", pen: "pink" },
  { query: "Why do leaves change color in autumn?", pen: "aqua" },
  { query: "Debounce a function in JavaScript", pen: "orange" },
  { query: "How long do boiled eggs last in the fridge?", pen: "green" },
];

export function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[42rem] flex-col items-center px-5 pt-[clamp(5rem,22vh,14rem)] pb-16">
      <h1>
        <Wordmark size="large" />
      </h1>
      <div className="mt-10 w-full">
        <SearchForm autoFocus />
      </div>
      <ul
        aria-label="Example searches"
        className="mt-12 flex flex-wrap justify-center gap-3"
      >
        {EXAMPLES.map(({ query, pen }) => (
          <li key={query} data-pen={pen}>
            <Link href={searchPath(query)} prefetch={false} className="example">
              {query}
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/about"
        className="text-secondary mt-12 underline-offset-4 hover:underline"
      >
        How it works
      </Link>
    </main>
  );
}
