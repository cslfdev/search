const RESULT_COUNT = 8;
export const MAX_PAGE_CHARACTERS = 50_000;

export const SEARCH_PATH = "/search";
export const CONTENTS_PATH = "/contents";

export function searchRequest(query: string) {
  return {
    query,
    type: "auto",
    numResults: RESULT_COUNT,
    contents: { text: { maxCharacters: MAX_PAGE_CHARACTERS } },
  };
}
