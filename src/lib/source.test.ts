import { expect, it } from "vitest";

import { cleanTitle, faviconPath, formatPublishedDate, formatSite } from "@/lib/source";

it("shows the site without www", () => {
  expect(formatSite("https://www.example.com/a?b=c")).toBe("example.com");
});

it("asks our own server for the icon", () => {
  expect(faviconPath("https://www.example.com/a?b=c")).toBe(
    "/api/favicon?host=www.example.com",
  );
});

it("shows month and year, and skips unusable dates", () => {
  expect(formatPublishedDate("2026-06-01T00:00:00.000Z")).toBe("Jun 2026");
  expect(formatPublishedDate("soon")).toBeUndefined();
  expect(formatPublishedDate()).toBeUndefined();
});

it.each([
  ["Why Do Cats Knead? | PetMD", "https://www.petmd.com/cat", "Why Do Cats Knead?"],
  ["Clean it | KitchenAid US", "https://www.kitchenaid.com/a", "Clean it"],
  [
    "Iron | Nutrition | JAMA | JAMA Network",
    "https://jamanetwork.com/a",
    "Iron | Nutrition",
  ],
  [
    "Canberra\n   \n  - Students | Britannica Kids | Homework Help",
    "https://kids.britannica.com/a",
    "Canberra - Students",
  ],
  [
    "TypeScript: Documentation - TypeScript 4.9",
    "https://www.typescriptlang.org/docs",
    "TypeScript: Documentation - TypeScript 4.9",
  ],
  [
    "Barista Express | How to descale",
    "https://www.youtube.com/watch",
    "Barista Express | How to descale",
  ],
  ["GitHub", "https://github.com", "GitHub"],
  ["", "https://example.com", ""],
])("cleans the title %j", (title, url, expected) => {
  expect(cleanTitle(title, url)).toBe(expected);
});
