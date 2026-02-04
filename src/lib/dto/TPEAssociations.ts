import { z } from "zod/mini";

export const TPEAssociation = z.object({
  user_id: z.uuid(),
  tpe_code: z.templateLiteral(["rdr_", z.string()]),
  serial_number: z.string(),
  created_at: z.optional(
    z.codec(z.string(), z.date(), {
      encode: (date: Date) => date.toISOString(),
      decode: (str: string) => new Date(str),
    }),
  ),
  updated_at: z.optional(
    z.codec(z.string(), z.date(), {
      encode: (date: Date) => date.toISOString(),
      decode: (str: string) => new Date(str),
    }),
  ),
});

export type TPEAssociation = z.infer<typeof TPEAssociation>;
