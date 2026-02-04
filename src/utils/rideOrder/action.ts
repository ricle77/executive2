"use server";

// import { redirect } from "next/navigation";
import { rideSchema } from "@/lib/validation-schemas/ride";
import { createLogipaxClient } from "../Logipax";

export async function rideOrderAction(_: unknown, formData: FormData) {
  console.log(formData);

  // Validate form data
  const {
    data: validatedData,
    error: validationError,
    success: validationSuccess,
  } = rideSchema.safeParse(Object.fromEntries(formData));

  if (!validationSuccess) {
    console.error(validationError);
    return { success: false as const, message: validationError.message };
  }

  const logipax = await createLogipaxClient();
  // @ts-expect-error Need to rework type to fit get_rate expected fields
  const amount = await logipax.get_rate({
    heure_prevue: `${validatedData.date_time.toLocaleDateString("fr")} ${validatedData.heure_prevue}`,
    adresse_pec: validatedData.depart,
    adresse_dep: validatedData.destination,
    id_typeVh: validatedData.id_typeVh,
    id_produit: validatedData.id_produit,
  });

  if (amount === 0) {
    return { success: false as const, message: "Impossible de calculer le tarif." };
  }

  return { success: true as const, amount };
}
