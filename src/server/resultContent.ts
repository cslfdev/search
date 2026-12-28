import { lettersAndDigits } from "@/lib/text";

const USELESS_RESULT_LENGTH = 300;

function repeatsTitle(line: string, title: string) {
  const text = lettersAndDigits(line);
  if (text === "") return line === "" || line === title.trim();
  const fullTitle = lettersAndDigits(title);
  return text === fullTitle || (/^#+\s/.test(line) && fullTitle.startsWith(text));
}

export function removeRepeatedTitle(text: string, title: string) {
  const lines = text.trim().split("\n");
  while (lines.length > 0 && repeatsTitle(lines[0]!.trim(), title)) lines.shift();
  return lines.join("\n");
}

export function hasUsefulContent(pageText: string) {
  return pageText.length >= USELESS_RESULT_LENGTH;
}
