"use server";

import { rideSchema } from "@/lib/validation-schemas/ride";

function validateForm(formData: FormData) {
  const { data, error } = rideSchema.safeParse({
    depart: formData.get("depart"),
    destination: formData.get("destination"),
    date_time: formData.get("date_time"),
    date_time_return: formData.get("date_time_return"),
    passengers: formData.get("passengers"),
    luggages: formData.get("luggages"),
    child_seats: formData.get("child_seats"),
    booster_seats: formData.get("booster_seats"),
    instructions: formData.get("instructions"),
  });

  if (error) return error.message;
  else return { ...data };
}

export async function rideOrderAction(prevState: any, formData: FormData) {
  console.log("=== DONNÉES REÇUES AU SERVEUR ===");
  console.log("Départ:", formData.get("depart"));
  console.log("Destination:", formData.get("destination"));
  console.log("Date/heure:", formData.get("date_time"));
  console.log("Passagers:", formData.get("passengers"));
  console.log("Véhicule:", formData.get("selected_vehicle"));
  console.log("Sièges:", formData.get("selected_seats"));

  for (const [key, value] of formData.entries()) {
    console.log(`${key}: ${value}`);
  }

  const validation = validateForm(formData);

  if (typeof validation === "string") return validation;

  // Retourner un message de succès pour l'instant
  return {
    success: true,
    message: "Données reçues avec succès !",
  };
}
