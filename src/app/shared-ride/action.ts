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
  });

  if (error) return error.message;
  else return { ...data };
}

export async function rideOrderAction(prevState: any, formData: FormData) {
  console.log("=== DONNÉES DU FORMULAIRE ===");

  // Affichage de toutes les données
  for (const [key, value] of formData.entries()) {
    console.log(`${key}: ${value}`);
  }

  // Récupération des valeurs spécifiques
  const depart = formData.get("depart") as string;
  const depart_bis = formData.get("depart_bis") as string;
  // const destination = formData.get("destination") as string;
  // const dateTime = formData.get("date_time") as string;

  console.log("=== DONNÉES STRUCTURÉES ===");
  console.log("Départ:", depart);
  console.log("Départ bis:", depart_bis);
  // console.log("Destination:", destination);
  // console.log("Date/Heure:", dateTime);

  const validation = validateForm(formData);

  console.log("Submit before check: ", validation)

  if (typeof validation === "string") return validation;

  console.log("Submit successful: ", validation)

  // Retourner un message de succès pour l'instant
  return {
    success: true,
    message: "Données reçues avec succès !",
  };
}
