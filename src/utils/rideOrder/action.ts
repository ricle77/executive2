"use server";

// import { redirect } from "next/navigation";
import { rideSchema } from "@/lib/validation-schemas/ride";
import { createLogipaxClient } from "../Logipax";

export async function rideOrderAction(_prevState: any, formData: FormData) {
  // Validate form data
  const {
    data: validatedData,
    error: validationError,
    success: validationSuccess,
  } = rideSchema.safeParse(Object.fromEntries(formData));

  if (!validationSuccess) {
    console.error(validationError);
    return {
      success: false,
      message: validationError.message,
    };
  }

  const logipax = await createLogipaxClient();
  // @ts-expect-error 🚧 Need to rework type to fit get_rate expected fields
  const { data: rateData, error: rateError } = await logipax.get_rate({
    heure_prevue: validatedData.heure_prevue,
    adresse_pec: validatedData.depart,
    adresse_dep: validatedData.destination,
    id_typeVh: validatedData.id_typeVh,
    id_produit: validatedData.id_produit,
  });

  if (rateError) {
    console.error(rateError);
    return {
      success: false,
      message: rateError.message,
    };
  }

  console.log(rateData);

  return {
    success: true,
    message: "Commande créée avec succès !",
  };
}
