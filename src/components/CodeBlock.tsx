"use client";

import { useQuery } from "@tanstack/react-query";

import { highlightCode } from "@/lib/highlight";

type CodeBlockProps = { code: string; language?: string };

export function CodeBlock({ code, language }: CodeBlockProps) {
  const { data: html } = useQuery({
    queryKey: ["highlight", language, code],
    queryFn: () => highlightCode(code, language),
  });

  if (html)
    return <div className="code-block" dangerouslySetInnerHTML={{ __html: html }} />;

  return (
    <div className="code-block">
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}
