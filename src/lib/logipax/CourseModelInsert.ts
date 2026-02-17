import z from "zod";

export const CourseModelInsert = z.object({
  heure_prevue: z
    .string()
    .regex(/(?:[\d]{2}\/[\d]{2}\/[\d]{4}) (?:[\d]{2}:[\d]{2})/g, "Date format must be: DD/MM/YYYY HH:MM"),
  heure_fin_prevue: z
    .string()
    .regex(/(?:[\d]{2}\/[\d]{2}\/[\d]{4}) (?:[\d]{2}:[\d]{2})/g, "Date format must be: DD/MM/YYYY HH:MM")
    .optional(),
  personne: z.string(),
  nb_pax: z.string().optional(),
  adresse_pec: z.string().optional(),
  adresse_dep: z.string().optional(),
  numVolPec: z.string().optional(),
  numVolDep: z.string().optional(),
  mail: z.email().optional(),
  mail_pax: z.email().optional(),
  telephone: z.string(),
  commentaire: z.string(),
  id_personne: z.number().optional(),
  id_typeVh: z.coerce.number<string>(),
  id_produit: z.coerce.number<string>(),
  id_client_utilisateur: z.coerce.number<string>().optional(),
  id_modreg: z.number().optional(),
  encaissement_chauffeur: z.boolean().optional(),
  noResaClient: z.string().optional(),
  nb_rehausseur: z.coerce.number().optional(),
  nb_siege_bb: z.coerce.number().optional(),
  heure_retour: z.string().optional(),
  heure_fin_retour: z.string().optional(),
  pec_retour: z.string().optional(),
  dep_retour: z.string().optional(),
  numVolPec_retour: z.string().optional(),
  id_typeVh_retour: z.coerce.number().optional(),
  id_produit_retour: z.coerce.number().optional(),
});

export type CourseModelInsert = z.infer<typeof CourseModelInsert>;
