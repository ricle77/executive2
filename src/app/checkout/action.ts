"use server";

import { SumUp } from "@sumup/sdk";
import { Failure, Success } from "@/utils/functions/result";
import { createClient } from "@/utils/supabase/server";

const SUMUP_API_KEY = process.env.SUMUP_API_KEY;
const SUMUP_MERCHANT_CODE = process.env.SUMUP_MERCHANT_CODE;

export type CheckoutData = {
  transactionId: string;
  clientTransactionId: string;
  status: "pending" | "success" | "failed";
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

  return Success({ userId: authData.claims.sub as string, tpeCode: readerData.tpe_code as string });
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
  } catch (err) {
    const error = err as { error?: SumUp.Readers.Problem };
    console.error(error);
    return Failure(new Error(error.error?.title ?? "Erreur lors de la création du paiement."));
  }
}

async function saveTransaction(userId: string, clientTransactionId: string) {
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
  const transactionResult = await saveTransaction(userId, client_transaction_id);
  if (!transactionResult.success) {
    return transactionResult;
  }

  return Success({
    transactionId: transactionResult.data.id as string,
    clientTransactionId: client_transaction_id,
    status: "pending" as const,
  });

  if (transactionError) {
    console.error(transactionError);
    return Result({ success: false, data: null, problem: { title: "" } });
  }

  return Result({ success: success, data: data, problem: null });
}

export async function retryCheckoutAction(amountInCents = 100): Promise<CheckoutResult> {
  return checkoutAction(amountInCents);
}
