import { z } from "zod/mini";

export const User = z.partial(
  z.object({
    user_id: z.uuid(),
    email: z.string(),
    created_at: z.codec(z.string(), z.date(), {
      encode: (date) => date.toISOString(),
      decode: (str) => new Date(str),
    }),
    updated_at: z.codec(z.string(), z.date(), {
      encode: (date) => date.toISOString(),
      decode: (str) => new Date(str),
    }),
  }),
);

export type User = z.infer<typeof User>;
