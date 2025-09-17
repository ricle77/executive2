import { z } from "zod";

export const rideSchema = z.object({
  // Step 1 - Ride info
  depart: z.string().trim(),
  destination: z.string().trim(),
  date_time: z.coerce.date(),
  date_time_return: z.coerce.date().nullable(),
  passengers: z.coerce
    .number()
    .min(1, "1 passager minimum est requis")
    .default(1),
  luggages: z.coerce.number().min(0).default(0),

  // Step 2 - Vehicle info
  selected_vehicle: z.string().min(1, "Veuillez sélectionner un véhicule"),
  selected_seats: z.string().min(1, "Veuillez sélectionner au moins un siège"),

  // Step 3 - Seats info & instructions
  child_seats: z.coerce.number().min(0).default(0),
  booster_seats: z.coerce.number().min(0).default(0),
  instructions: z.string().optional(),

  // Step 4 - Client info
  first_name: z.string().trim().min(1, "Le prénom est requis"),
  last_name: z.string().trim().min(1, "Le nom est requis"),
  email: z.string().email("Email invalide"),
  phone: z.string().trim().min(1, "Le numéro de téléphone est requis"),

  // Step 5 - Payment info
  card_name: z.string().trim().min(1, "Le nom du titulaire est requis"),
  card_number: z
    .string()
    .trim()
    .min(16, "Numéro de carte invalide")
    .max(16, "Numéro de carte invalide"),
  card_expiration: z.coerce.date(),
  card_cvc: z.string().trim().min(3, "CVC invalide"),
});
