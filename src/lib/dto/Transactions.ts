import { z } from "zod/mini";

export const Transaction = z.partial(
  z.object({
    id: z.bigint(),
    user_id: z.uuid(),
    sumup_transaction_id: z.string(),
    status: z.union([z.literal("pending"), z.literal("success"), z.literal("failed")]),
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

export type Transaction = z.infer<typeof Transaction>;
