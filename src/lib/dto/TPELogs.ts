import { z } from "zod/mini";

export const TPELog = z.partial(
  z.object({
    user_id: z.uuid(),
    borne_id: z.uuid(),
    tpe_id: z.uuid(),
    created_at: z.codec(z.string(), z.date(), {
      encode: (date) => date.toISOString(),
      decode: (str) => new Date(str),
    }),
  }),
);

export type TPELog = z.infer<typeof TPELog>;
