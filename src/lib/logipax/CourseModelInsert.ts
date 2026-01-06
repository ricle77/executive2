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
  adresse_pec: z.string(),
  adresse_dep: z.string(),
  numVolPec: z.string().optional(),
  numVolDep: z.string().optional(),
  mail: z.email().optional(),
  mail_pax: z.email().optional(),
  telephone: z.string(),
  commentaire: z.string(),
  id_personne: z.number().optional(),
  id_typeVh: z.number(),
  id_produit: z.number(),
  id_modreg: z.number().optional(),
  id_client_utilisateur: z.number(),
  encaissement_chauffeur: z.boolean().optional(),
  noResaClient: z.string().optional(),
  nb_rehausseur: z.number().optional(),
  nb_siege_bb: z.number().optional(),
  heure_retour: z.string().optional(),
  heure_fin_retour: z.string().optional(),
  pec_retour: z.string().optional(),
  dep_retour: z.string().optional(),
  numVolPec_retour: z.string().optional(),
  id_typeVh_retour: z.number().optional(),
  id_produit_retour: z.number().optional(),
});

export type CourseModelInsert = z.infer<typeof CourseModelInsert>;

// export type CourseModelInsert = {
//   heure_prevue?: string;
//   heure_fin_prevue?: string;
//   personne?: string;
//   nb_pax?: string;
//   adresse_pec?: string;
//   adresse_dep?: string;
//   numVolPec?: string;
//   numVolDep?: string;
//   mail?: string;
//   mail_pax?: string;
//   telephone?: string;
//   commentaire?: string;
//   id_personne?: number;
//   id_typeVh?: number;
//   id_produit?: number;
//   id_modreg?: number;
//   id_client_utilisateur?: number;
//   encaissement_chauffeur?: boolean;
//   noResaClient?: string;
//   nb_rehausseur?: number;
//   nb_siege_bb?: number;
//   heure_retour?: string;
//   heure_fin_retour?: string;
//   pec_retour?: string;
//   dep_retour?: string;
//   numVolPec_retour?: string;
//   id_typeVh_retour?: number;
//   id_produit_retour?: number;
// };
