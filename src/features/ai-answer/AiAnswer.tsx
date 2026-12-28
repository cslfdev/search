import type { UseQueryResult } from "@tanstack/react-query";
import { Sparkles } from "lucide-react";

import { LoadStatus } from "@/features/ai-answer/LoadStatus";

export function AiAnswer({ answer }: { answer: UseQueryResult<string> }) {
  return (
    <section aria-label="AI answer" aria-live="polite" className="ai-panel">
      <Sparkles className="mt-1 size-5 shrink-0 text-(--ai)" aria-hidden />
      <div className="min-w-0 flex-1">
        <LoadStatus query={answer} label="Reading the page" />
        {answer.data && <p className="whitespace-pre-line">{answer.data}</p>}
      </div>
    </section>
  );
}
