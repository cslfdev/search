import { z } from "zod";

const isSvg = (url: string) =>
  URL.canParse(url) && new URL(url).pathname.toLowerCase().endsWith(".svg");

export const pictureSchema = z
  .url({ protocol: /^https?$/ })
  .refine((url) => !isSvg(url))
  .optional()
  .catch(undefined);
