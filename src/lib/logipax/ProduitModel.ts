import { z } from "zod/mini";

export const ProduitModel = z.object({
  id_produit: z.string(),
  libelle: z.string(),
  adr_pec: z.nullable(z.string()),
  adr_dep: z.nullable(z.string()),
});

export type ProduitModel = z.infer<typeof ProduitModel>;
