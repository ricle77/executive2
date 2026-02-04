import { z } from "zod/mini";

export const TypeVhModel = z.object({
  id_typeVh: z.coerce.number(),
  libelle: z.string(),
});

export type TypeVhModel = z.infer<typeof TypeVhModel>;
