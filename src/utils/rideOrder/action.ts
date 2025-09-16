"use server";

import { rideSchema } from "@/lib/validation-schemas/ride";
import { redirect } from "next/navigation";

function validateForm(formData: FormData) {
  const { data, error } = rideSchema.safeParse({
    // Step 1 - Ride info
    depart: formData.get("depart"),
    destination: formData.get("destination"),
    date_time: formData.get("date_time"),
    date_time_return: formData.get("date_time_return"),
    passengers: formData.get("passengers"),
    luggages: formData.get("luggages"),

    // Step 2 - Vehicle info
    selected_vehicle: formData.get("selected_vehicle"),
    selected_seats: formData.get("selected_seats"),

    // Step 3 - Seats info & instructions
    child_seats: formData.get("child_seats"),
    booster_seats: formData.get("booster_seats"),
    instructions: formData.get("instructions"),

    // Step 4 - Client info
    first_name: formData.get("first_name"),
    last_name: formData.get("last_name"),
    email: formData.get("email"),
    phone: formData.get("phone"),

    // Step 5 - Payment info
    card_name: formData.get("card_name"),
    card_number: formData.get("card_number"),
    card_expiration: formData.get("card_expiration"),
    card_cvc: formData.get("card_cvc"),
  });

  if (error) return { success: false, message: error.message };
  else return { success: true, message: null };
}

export async function rideOrderAction(prevState: any, formData: FormData) {
  console.log("=== DONNÉES REÇUES AU SERVEUR ===");

  for (const [key, value] of formData.entries()) {
    console.log(`${key}: ${value}`);
  }

  console.log("\n=== VALIDATION ===");
  const validated = validateForm(formData);

  if (validated) redirect("/confirmation");

  // Retourner un message de succès pour l'instant
  return {
    success: true,
    message: "Données reçues avec succès !",
  };
}
