"use server";

import { SumUp } from "@sumup/sdk";
import { Resend } from "resend";

import { CourseModelInsert } from "@/lib/logipax/CourseModelInsert";
import { ConfirmationEmailTemplate } from "@/templates/email/ConfirmationEmail";
import { Failure, Success } from "@/utils/functions/result";
import { createLogipaxClient } from "@/utils/Logipax";
import { createClient } from "@/utils/supabase/server";

const SUMUP_API_KEY = process.env.SUMUP_API_KEY;
const SUMUP_MERCHANT_CODE = process.env.SUMUP_MERCHANT_CODE;
const RESEND_API_KEY = process.env.RESEND_API_KEY;

export type CheckoutData = {
  transactionId: string;
  clientTransactionId: string;
  status: "PENDING" | "SUCCESS" | "FAILED";
};

export type CheckoutResult =
  | { success: true; data: CheckoutData; error: null }
  | { success: false; data: null; error: Error };

async function getAuthenticatedUserAndReader() {
  const supabase = await createClient();

  const { data: authData, error: authError } = await supabase.auth.getClaims();

  if (!authData || authError) {
    console.error(authError ?? new Error("Unknown error (user not connected?)"));
    return Failure(new Error("Utilisateur non connecté."));
  }

  const { data: readerData, error: readerError } = await supabase
    .from("tpe_associations")
    .select("tpe_code")
    .eq("user_id", authData.claims.sub)
    .single();

  if (readerError || !readerData) {
    console.error(readerError);
    return Failure(new Error("TPE non trouvé."));
  }

  return Success({
    userId: authData.claims.sub as string,
    tpeCode: readerData.tpe_code as string,
  });
}

async function createSumUpCheckout(readerId: string, amountInCents: number) {
  if (!SUMUP_API_KEY || !SUMUP_MERCHANT_CODE) {
    console.error(new Error("Configuration SumUp manquante."));
    return Failure(new Error("Configuration SumUp manquante. Veuillez contacter l'administrateur."));
  }

  const sumupClient = new SumUp({ apiKey: SUMUP_API_KEY });

  try {
    const response = await sumupClient.readers.createCheckout(SUMUP_MERCHANT_CODE, readerId, {
      total_amount: { currency: "EUR", minor_unit: 2, value: amountInCents },
      return_url: `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/sumup-checkout-status`,
    });

    if (!response.data) {
      return Failure(new Error("Réponse SumUp invalide."));
    }

    return Success(response.data);
  } catch (error) {
    console.error(error);
    return Failure(new Error("Erreur lors de la création du paiement."));
  }
}

async function saveTransaction(userId: string, clientTransactionId: string, amount: number) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("transactions")
    .insert({
      user_id: userId,
      sumup_transaction_id: clientTransactionId,
      status: "PENDING",
    })
    .select("id")
    .single();

  if (error || !data) {
    console.error(error);
    return Failure(new Error("Erreur lors de l'enregistrement de la transaction."));
  }

  return Success(data);
}

export async function checkoutAction(amountInCents = 100): Promise<CheckoutResult> {
  // Get authenticated user and their TPE
  const authResult = await getAuthenticatedUserAndReader();

  if (!authResult.success) {
    return authResult;
  }

  const { userId, tpeCode } = authResult.data;

  // Create SumUp checkout
  const checkoutResult = await createSumUpCheckout(tpeCode, amountInCents);

  if (!checkoutResult.success) {
    return checkoutResult;
  }

  const { client_transaction_id } = checkoutResult.data;

  // Save transaction to database
  const transactionResult = await saveTransaction(userId, client_transaction_id, amountInCents);

  if (!transactionResult.success) {
    return transactionResult;
  }

  return Success({
    transactionId: transactionResult.data.id as string,
    clientTransactionId: client_transaction_id,
    status: "PENDING" as const,
  });
}

export async function retryCheckoutAction(amountInCents = 100): Promise<CheckoutResult> {
  return checkoutAction(amountInCents);
}

/* -------------------------------------------------------------------------- */

async function getReader() {
  // Récupérer le client Supabase
  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getClaims();

  if (!authData || authError) {
    console.error(new Error("Utilisateur non connecté ou JWT invalide"));
    return Failure(new Error("Utilisateur non connecté."));
  }

  // Récupérer le TPE associé à l'utilisateur/borne
  const { data: readerData, error: readerError } = await supabase
    .from("tpe_associations")
    .select()
    .eq("user_id", authData.claims.sub)
    .single();

  if (readerError) {
    console.error(readerError);
    return Failure(new Error("TPE non trouvé."));
  }

  return Success(readerData);
}

async function checkout(readerId: string) {
  // Variables d'environnement SUMUP
  if (!SUMUP_API_KEY || !SUMUP_MERCHANT_CODE) {
    console.error(new Error("Configuration SumUp manquante. Veuillez contacter l'administrateur."));
    return Failure(new Error("Configuration SumUp manquante. Veuillez contacter l'administrateur."));
  }

  // Créer le client SumUp
  const sumupClient = new SumUp({ apiKey: SUMUP_API_KEY });

  if (!sumupClient) {
    console.error(new Error("Erreur lors de la création du client SumUp."));
    return Failure(new Error("Erreur lors de la création du client SumUp."));
  }

  // Créer le checkout
  const { success, data, error } = await sumupClient.readers
    .createCheckout(SUMUP_MERCHANT_CODE, readerId, {
      total_amount: { currency: "EUR", minor_unit: 2, value: 100 },
      return_url: "https://eiacrfzwptokqofiuorc.supabase.co/functions/v1/sumup-checkout-status",
    })
    .then(({ data }: Readonly<SumUp.Readers.CreateReaderCheckoutResponse>) => Success(data))
    .catch(({ error }: Readonly<{ error: SumUp.Readers.Problem }>) => Failure(new Error(error.title)));

  if (!success) {
    console.error(error);
    return Failure(new Error("Erreur lors du checkout"));
  }

  // Récupérer le client Supabase
  const supabase = await createClient();

  const { data: authData, error: authError } = await supabase.auth.getClaims();

  if (!authData || authError) {
    console.error(authError);
    return Failure(new Error("Utilisateur non connecté."));
  }

  const { data: transactionData, error: transactionError } = await supabase.from("transactions").insert({
    user_id: authData.claims.sub,
    sumup_transaction_id: data?.client_transaction_id,
  });

  if (transactionError) {
    console.error(transactionError);
    return Failure(new Error("Erreur lors de la création de la transaction."));
  }

  return Success(data);
}

// SERVER ACTION FUNCTION
// export async function checkoutAction() {
//   // Récupérer le TPE associé à l'utilisateur/borne
//   const { success, data, problem } = await getReader();

//   if (!success) {
//     console.error(problem);
//     return Result({ success: false, data: null, problem: problem });
//   }

//   // Créer le checkout
//   const { success: checkoutSuccess, data: checkoutData, problem: checkoutProblem } = await checkout(data.tpe_code);

//   if (!checkoutSuccess) {
//     console.error(checkoutProblem);
//     return Result({ success: false, data: null, problem: checkoutProblem });
//   }

//   return Result({ success: true, data: checkoutData, problem: null });
// }
//
export async function sendConfirmationEmail(
  customer: {
    firstname: string;
    lastname: string;
    email: string;
  },
  ride: {
    depart: string;
    destination: string;
    date_time: string;
    date_time_return: string | null;
  },
) {
  const formatDate = (value: string) =>
    new Date(`${value}:00`).toLocaleDateString("fr-FR", {
      weekday: "long",
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
    });

  const formattedDate = formatDate(ride.date_time);
  const formattedDateReturn = ride.date_time_return ? formatDate(ride.date_time_return) : null;

  const resend = new Resend(RESEND_API_KEY);

  const { data, error } = await resend.emails.send({
    from: "Executive Transferts <send@executive-transferts.com>",
    to: customer.email,
    subject: "Confirmation de votre réservation",
    react: ConfirmationEmailTemplate({
      firstName: customer.firstname,
      lastName: customer.lastname,
      depart: ride.depart,
      destination: ride.destination,
      date: formattedDate,
      dateReturn: formattedDateReturn,
    }),
  });

  if (error) {
    console.error(error);
    return Failure(new Error("Erreur lors de l'envoi de l'email de confirmation."));
  }

  const { data: data2, error: error2 } = await resend.emails.send({
    from: "Executive Transferts <send@executive-transferts.com>",
    to: "executivetransferts@gmail.com",
    subject: "Confirmation de votre réservation",
    react: ConfirmationEmailTemplate({
      firstName: customer.firstname,
      lastName: customer.lastname,
      depart: ride.depart,
      destination: ride.destination,
      date: formattedDate,
      dateReturn: formattedDateReturn,
    }),
  });

  if (error2) {
    console.error(error2);
    return Failure(new Error("Erreur lors de l'envoi de l'email de confirmation à l'administrateur."));
  }

  return Success(data);
}

export async function insertCourseAction(formData: FormData) {
  const { success, data, error } = CourseModelInsert.safeParse(Object.fromEntries(formData));

  if (!success) {
    console.error("insertCourseAction validation error:", error);
    return Failure(new Error("Données du formulaire invalides."));
  }

  try {
    const logipaxClient = await createLogipaxClient();
    return await logipaxClient.insert_course(data);
  } catch (e) {
    console.error("insertCourseAction Logipax error:", e);
    return Failure(new Error("Erreur lors de l'insertion de la course dans Logipax."));
  }
}
