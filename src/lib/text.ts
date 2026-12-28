export function lettersAndDigits(text: string) {
  return text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}
