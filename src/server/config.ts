import { z } from "zod";

const environment = z.object({
  EXA_KEY: z.string().min(1),
});

export const config = environment.parse(process.env);
