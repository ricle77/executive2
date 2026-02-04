import { z } from "zod";

export const rideSchema = z.object({
  // Step 1 - Ride info
  depart: z.string().trim(),
  destination: z.string().trim(),
  date_time: z.coerce.date(),
  date_time_return: z.preprocess((value) => (value === "" ? null : value), z.coerce.date().nullish()),
  passengers: z.coerce.number().min(1, "1 passager minimum est requis"),
  luggages: z.coerce.number().min(0),

  // Added fields for API
  id_produit: z.coerce.number().min(1, "L'ID du produit est requis"),
  id_typeVh: z.coerce.number().min(1, "Le type de véhicule est requis"),
  heure_prevue: z.string().min(1, "L'heure prévue est requise"),
  heure_retour_prevue: z.string().min(1, "L'heure de retour prévue est requise").nullish(),

  // Step 2 - Vehicle info
  selected_vehicle: z.string().nullish(),

  // Step 3 - Seats info & instructions
  child_seats: z.coerce.number().min(0).default(0),
  booster_seats: z.coerce.number().min(0).default(0),
  instructions: z.string().nullish(),

  // Step 4 - Client info
  first_name: z.string().trim().min(1, "Le prénom est requis"),
  last_name: z.string().trim().min(1, "Le nom est requis"),
  email: z.email("Email invalide"),
  phone: z.string().trim().min(1, "Le numéro de téléphone est requis"),
});
