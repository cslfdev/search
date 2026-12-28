import type { SearchResult } from "@/server/exa";

type ResultProps = { result: SearchResult };

export function Result({ result }: ResultProps) {
  const { url, title, pageText } = result;

  return (
    <article className="flex h-full flex-col lg:grid lg:grid-cols-(--page-columns) lg:grid-rows-1">
      <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto lg:col-span-2 lg:col-start-2 lg:pr-(--tools-width)">
        <div className="page-column pt-8 pb-10 lg:pt-10 lg:pb-16">
          <div className="document text-lg leading-relaxed">
            <header className="masthead">
              <h2 className="marked-title">
                <a href={url} target="_blank" rel="noreferrer">
                  {title}
                </a>
              </h2>
            </header>
            <div className="whitespace-pre-line">{pageText}</div>
          </div>
        </div>
      </div>
    </article>
  );
}
