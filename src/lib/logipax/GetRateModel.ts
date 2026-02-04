import type { z } from "zod/mini";
import { CourseModelInsert } from "./CourseModelInsert";

export const GetRateModel = CourseModelInsert.pick({
  heure_prevue: true,
  adresse_pec: true,
  adresse_dep: true,
  id_typeVh: true,
  id_produit: true,
  id_client_utilisateur: true,
});

export type GetRateModel = z.infer<typeof GetRateModel>;
