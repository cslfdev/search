import { Sparkles } from "lucide-react";

import { penAt } from "@/lib/site";

const PAGE_COUNT = 144;
const FOUND_PAGES = [9, 28, 45, 61, 74, 98, 112, 133];

const LINE_WIDTHS = [
  "94%",
  "88%",
  "97%",
  "72%",
  "91%",
  "96%",
  "85%",
  "93%",
  "58%",
  "79%",
];

export function FoundPagesDrawing() {
  return (
    <div aria-hidden className="grid grid-cols-24 gap-1 sm:gap-1.5">
      {Array.from({ length: PAGE_COUNT }, (_, index) => {
        const rank = FOUND_PAGES.indexOf(index);
        const isFound = rank >= 0;
        return (
          <span
            key={index}
            data-pen={isFound ? penAt(rank) : undefined}
            className={`aspect-3/4 rounded-xs ${isFound ? "bg-(--pen)" : "bg-base-300"}`}
          />
        );
      })}
    </div>
  );
}

export function PageTextDrawing() {
  return (
    <div aria-hidden data-pen={penAt(0)} className="document mx-auto max-w-sm">
      <div>
        <span className="block h-6 w-3/4 rounded-sm bg-(--pen)" />
      </div>
      <div className="space-y-2.5">
        {LINE_WIDTHS.map((width) => (
          <span
            key={width}
            style={{ width }}
            className="bg-base-300 block h-3.5 rounded-xs"
          />
        ))}
      </div>
    </div>
  );
}

export function ResultScreenDrawing() {
  return (
    <div
      aria-hidden
      className="border-base-300 grid grid-cols-[2fr_6fr_1fr] overflow-hidden rounded-xl border"
    >
      <div className="border-base-300 space-y-2 border-r p-2 sm:p-4">
        {FOUND_PAGES.map((page, rank) => (
          <span
            key={page}
            data-pen={penAt(rank)}
            className={`block h-3 rounded-xs sm:h-4 ${rank === 0 ? "bg-(--pen)" : "bg-base-300"}`}
          />
        ))}
      </div>
      <div className="p-3 sm:p-6">
        <div data-pen={penAt(0)} className="bg-base-200 overflow-hidden rounded-lg">
          <div className="bg-base-300 h-12 sm:h-20" />
          <span className="relative mx-3 -mt-2 block h-4 w-3/4 rounded-sm bg-(--pen) sm:mx-4" />
          <div className="border-base-300 flex items-center border-b px-3 py-2 sm:px-4">
            <span className="bg-secondary h-2.5 w-1/4 rounded-xs" />
            <span className="ml-auto grid h-4 w-8 place-items-center rounded-sm bg-(--ai) text-(--ai-ink)">
              <Sparkles className="size-3" />
            </span>
          </div>
          <div className="space-y-2 p-3 sm:p-4">
            {LINE_WIDTHS.map((width) => (
              <span
                key={width}
                style={{ width }}
                className="bg-secondary block h-2.5 rounded-xs"
              />
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center gap-2 py-2 pr-3 sm:py-4 sm:pr-4">
        <span className="bg-base-300 size-5 rounded-full" />
        <span className="bg-base-300 size-5 rounded-full" />
      </div>
    </div>
  );
}
