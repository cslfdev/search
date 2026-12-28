import { LoadingLines } from "@/components/LoadingLines";
import { penAt } from "@/lib/site";

export function ResultLoading() {
  return (
    <div role="status" data-pen={penAt(0)} className="feed-page animate-delayed-in">
      <span className="sr-only">Searching</span>
      <div
        aria-hidden
        className="flex h-full flex-col lg:grid lg:grid-cols-(--page-columns) lg:grid-rows-1"
      >
        <div className="sources-pane hidden lg:block" />
        <div className="page-column min-h-0 flex-1 pt-8 lg:pt-10">
          <div className="document">
            <div className="masthead">
              <div className="marked-title">
                <span className="loading-line w-4/5" />
              </div>
            </div>
            <div className="result-bar">
              <div className="flex h-11 items-center">
                <span className="loading-line w-40" />
              </div>
            </div>
            <div className="sheet text-lg">
              <LoadingLines />
            </div>
          </div>
        </div>
        <div className="tools-pane h-(--bar-height) lg:hidden" />
      </div>
    </div>
  );
}
