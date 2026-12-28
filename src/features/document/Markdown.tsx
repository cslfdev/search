import type { ReactNode } from "react";
import ReactMarkdown, { defaultUrlTransform, type Components } from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import remarkGfm from "remark-gfm";

function Heading({ children }: { children?: ReactNode }) {
  return <h3>{children}</h3>;
}

const components: Components = {
  h1: Heading,
  h2: Heading,
  h3: Heading,
  h4: Heading,
  h5: Heading,
  h6: Heading,
  a: ({ href, children }) =>
    href ? (
      <a href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    ) : (
      children
    ),
  table: ({ children }) => (
    <div className="overflow-x-auto">
      <table className="table">{children}</table>
    </div>
  ),
  pre: ({ children }) => (
    <div className="code-block">
      <pre>{children}</pre>
    </div>
  ),
};

function resolveUrl(url: string, pageUrl: string) {
  return URL.canParse(url, pageUrl)
    ? defaultUrlTransform(new URL(url, pageUrl).href)
    : "";
}

type MarkdownProps = { text: string; pageUrl: string };

export function Markdown({ text, pageUrl }: MarkdownProps) {
  return (
    <div className="sheet page-text">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeSanitize]}
        components={components}
        disallowedElements={["img", "hr"]}
        urlTransform={(url) => resolveUrl(url, pageUrl)}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
}
