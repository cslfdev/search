const FALLBACK_LANGUAGE = "javascript";

export async function highlightCode(code: string, language?: string) {
  const { bundledLanguages, codeToHtml } = await import("shiki");
  const isSupported = language !== undefined && language in bundledLanguages;
  const isPlainText =
    language === "text" || language === "txt" || language === "plaintext";

  return codeToHtml(code, {
    lang: isSupported ? language : isPlainText ? "text" : FALLBACK_LANGUAGE,
    theme: "github-dark-default",
  });
}
