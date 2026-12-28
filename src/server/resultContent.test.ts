import { expect, it } from "vitest";

import { removeRepeatedTitle } from "@/server/resultContent";

it("removes the title from the start of the page only", () => {
  expect(removeRepeatedTitle("Eggs\n\n# Eggs\n\nBoil them.\n\nEggs", "Eggs")).toBe(
    "Boil them.\n\nEggs",
  );
  expect(removeRepeatedTitle("Eggs", "Eggs")).toBe("");
});

it("removes the title when only its formatting differs", () => {
  expect(
    removeRepeatedTitle("# The `satisfies` operator\n\nText", "The satisfies Operator"),
  ).toBe("Text");
});

it("removes the full title and a heading that shortens it", () => {
  const title = "Next.js 16 | Next.js";
  expect(
    removeRepeatedTitle("Next.js 16 | Next.js\n\n# Next.js 16\n\nIt is out.", title),
  ).toBe("It is out.");
  expect(removeRepeatedTitle("Next.js\n\nIt is out.", title)).toBe(
    "Next.js\n\nIt is out.",
  );
});

it("keeps a first line that has only symbols", () => {
  expect(removeRepeatedTitle("```\ncode\n```", "???")).toBe("```\ncode\n```");
});
