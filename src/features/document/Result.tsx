import { Markdown } from "@/features/document/Markdown";
import { ResultPicture } from "@/features/document/ResultPicture";
import { SourceIcon } from "@/features/document/SourceIcon";
import { formatPublishedDate, formatSite } from "@/lib/source";
import type { SearchResult } from "@/server/exa";

type ResultProps = { result: SearchResult; position: string };

export function Result({ result, position }: ResultProps) {
  const { url, title, publishedDate, pictureUrl, pageText } = result;
  const date = formatPublishedDate(publishedDate);

  return (
    <article className="flex h-full flex-col lg:grid lg:grid-cols-(--page-columns) lg:grid-rows-1">
      <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto lg:col-span-2 lg:col-start-2 lg:pr-(--tools-width)">
        <div className="page-column pt-8 pb-10 lg:pt-10 lg:pb-16">
          <div className="document text-lg leading-relaxed">
            <header className="masthead">
              {pictureUrl && <ResultPicture url={pictureUrl} />}
              <h2 className="marked-title">
                <a href={url} target="_blank" rel="noreferrer">
                  {title}
                </a>
              </h2>
            </header>
            <div className="result-bar">
              <div className="flex min-w-0 items-center gap-3 text-base leading-snug">
                <SourceIcon url={url} />
                <div className="min-w-0">
                  <p className="truncate font-semibold">{formatSite(url)}</p>
                  {date && <p className="text-secondary text-sm">{date}</p>}
                </div>
              </div>
            </div>
            <Markdown text={pageText} pageUrl={url} />
          </div>
        </div>
      </div>

      <div className="tools-pane flex h-(--bar-height) items-center px-5 tabular-nums sm:px-8 lg:hidden">
        {position}
      </div>
    </article>
  );
}
