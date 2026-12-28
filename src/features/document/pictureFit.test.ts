import { expect, test } from "vitest";

import { pictureFit } from "@/features/document/pictureFit";

test("fills the frame with a wide, sharp picture", () => {
  const picture = { naturalWidth: 768, naturalHeight: 403, clientWidth: 768 };
  expect(pictureFit(picture)).toBe("fill");
});

test("shows square and tall pictures whole", () => {
  const square = { naturalWidth: 768, naturalHeight: 768, clientWidth: 768 };
  const tall = { naturalWidth: 768, naturalHeight: 1200, clientWidth: 768 };
  expect(pictureFit(square)).toBe("whole");
  expect(pictureFit(tall)).toBe("whole");
});

test("does not enlarge a small picture", () => {
  const picture = { naturalWidth: 200, naturalHeight: 100, clientWidth: 768 };
  expect(pictureFit(picture)).toBe("whole");
});
