"use server";

// import { redirect } from "next/navigation";
import { rideSchema } from "@/lib/validation-schemas/ride";
import { createLogipaxClient } from "../Logipax";

export async function rideOrderAction(_: unknown, formData: FormData) {
  const isOneWay = formData.get("oneWayRide") === "true";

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

  console.log(validatedData.date_time);

  const logipax = await createLogipaxClient();
  const amount =
    // @ts-expect-error Need to rework type to fit get_rate expected fields
    (await logipax.get_rate({
      heure_prevue: `${validatedData.date_time.toLocaleDateString("fr")} ${validatedData.heure_prevue}`,
      // heure_retour: isOneWay ? "" : `${validatedData.date_time_return?.toLocaleDateString("fr")} ${validatedData.heure_retour_prevue}`,
      adresse_pec: validatedData.depart,
      adresse_dep: validatedData.destination,
      // pec_retour: isOneWay ? "" : validatedData.destination,
      // dep_retour: isOneWay ? "" : validatedData.depart,
      id_typeVh: validatedData.id_typeVh,
      id_produit: validatedData.id_produit,
    })) * (isOneWay ? 1 : 2);

  // if (amount === 0) {
  //   return { success: false as const, message: "Impossible de calculer le tarif." };
  // }

  return { success: true as const, amount };
}
