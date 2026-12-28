import { ArrowDown, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { CodeBlock } from "@/components/CodeBlock";
import { SearchForm } from "@/components/SearchForm";
import { Wordmark } from "@/components/Wordmark";
import {
  FoundPagesDrawing,
  PageTextDrawing,
  ResultScreenDrawing,
} from "@/features/about/AboutDrawings";
import { APP_NAME } from "@/lib/site";
import {
  CONTENTS_PATH,
  MAX_PAGE_CHARACTERS,
  SEARCH_PATH,
  searchRequest,
} from "@/server/exaRequests";

export const metadata: Metadata = {
  title: "How it works",
  description: `How ${APP_NAME} gets its results from Exa.`,
};

const EXAMPLE_QUERY = "Why do leaves change color in autumn?";

function Code({ children }: { children: ReactNode }) {
  return (
    <code className="bg-base-200 rounded-sm px-[0.3em] py-[0.1em] text-[0.875em]">
      {children}
    </code>
  );
}

type Step = { title: string; text: ReactNode; drawing: ReactNode };

const STEPS: Step[] = [
  {
    title: "You type a search",
    text: "Press the search icon to run this example.",
    drawing: <SearchForm query={EXAMPLE_QUERY} />,
  },
  {
    title: "The server calls the Exa Search API",
    text: (
      <>
        {APP_NAME} sends one <Code>POST</Code> request to{" "}
        <Code>api.exa.ai{SEARCH_PATH}</Code>.{" "}
        <a
          href="https://exa.ai/docs/reference/search"
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-[0.2em]"
        >
          Read the Search API reference
        </a>
      </>
    ),
    drawing: (
      <div className="[--surface:var(--color-base-200)]">
        <CodeBlock
          language="json"
          code={JSON.stringify(searchRequest(EXAMPLE_QUERY), null, 2)}
        />
      </div>
    ),
  },
  {
    title: "Exa finds eight pages",
    text: (
      <>
        The search type <Code>auto</Code> combines neural search, which compares meaning,
        with keyword search, which compares words. Exa ranks the best matches from its own
        index of the web.
      </>
    ),
    drawing: <FoundPagesDrawing />,
  },
  {
    title: "Exa sends back their text and pictures",
    text: (
      <>
        The same response holds the text of each page in <Code>text</Code>, up to{" "}
        {MAX_PAGE_CHARACTERS.toLocaleString("en-US")} characters per page. If a page has a
        preview picture, its address is in <Code>image</Code>, and your browser loads the
        picture from there.
      </>
    ),
    drawing: <PageTextDrawing />,
  },
  {
    title: "You read the results here",
    text: "You see all the text that Exa sent for a page. Pages with almost no text are left out.",
    drawing: <ResultScreenDrawing />,
  },
  {
    title: "You can ask for a short answer",
    text: (
      <>
        If a page is long, press this button on its result. It sends a second request to{" "}
        <Code>api.exa.ai{CONTENTS_PATH}</Code>, which returns a <Code>summary</Code> of
        that page that answers your search.
      </>
    ),
    drawing: (
      <span className="ai-button pointer-events-none">
        <Sparkles className="size-4.5" aria-hidden />
        AI answer
      </span>
    ),
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-[42rem] px-5 pt-10 pb-20">
      <Link href="/" aria-label={`${APP_NAME} home`}>
        <Wordmark size="small" />
      </Link>
      <h1 className="mt-12 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
        How {APP_NAME} works
      </h1>
      <ol className="mt-12">
        {STEPS.map(({ title, text, drawing }, index) => (
          <li key={title}>
            {index > 0 && (
              <ArrowDown className="text-secondary mx-auto my-10 size-8" aria-hidden />
            )}
            <h2 className="text-2xl font-bold">{title}</h2>
            <p className="mt-2 text-lg leading-relaxed">{text}</p>
            <div className="mt-6">{drawing}</div>
          </li>
        ))}
      </ol>
    </main>
  );
}
