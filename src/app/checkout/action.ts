"use server";

import { SumUp } from "@sumup/sdk";
import { Result } from "@/utils/functions/result";
import { createClient } from "@/utils/supabase/server";

const SUMUP_API_KEY = process.env.SUMUP_API_KEY;
const SUMUP_MERCHANT_CODE = process.env.SUMUP_MERCHANT_CODE;

async function getReader() {
  // Récupérer le client Supabase
  const supabase = await createClient();

  const { data: authData, error: authError } = await supabase.auth.getClaims();

  if (!authData || authError) {
    console.error(new Error("Utilisateur non connecté ou JWT invalide"));
    return Result({ success: false, data: null, problem: { title: "Utilisateur non connecté." } });
  }

  // Récupérer le TPE associé à l'utilisateur/borne
  const { data: readerData, error: readerError } = await supabase
    .from("tpe_associations")
    .select()
    .eq("user_id", authData.claims.sub)
    .single();

  if (readerError) {
    console.error(readerError);
    return Result({ success: false, data: null, problem: { title: "TPE non trouvé." } });
  }

  return Result({ success: true, data: readerData, problem: null });
}

async function checkout(readerId: string) {
  // Variables d'environnement SUMUP
  if (!SUMUP_API_KEY || !SUMUP_MERCHANT_CODE) {
    console.error(new Error("Configuration SumUp manquante. Veuillez contacter l'administrateur."));
    return Result({
      success: false,
      data: null,
      problem: { title: "Configuration SumUp manquante. Veuillez contacter l'administrateur." },
    });
  }

  // Créer le client SumUp
  const sumupClient = new SumUp({ apiKey: SUMUP_API_KEY });

  if (!sumupClient) {
    console.error(new Error("Erreur lors de la création du client SumUp."));
    return Result({ success: false, data: null, problem: { title: "Erreur lors de la création du client SumUp." } });
  }

  // Créer le checkout
  const { success, data, problem } = await sumupClient.readers
    .createCheckout(SUMUP_MERCHANT_CODE, readerId, {
      total_amount: { currency: "EUR", minor_unit: 2, value: 100 },
      return_url: "https://eiacrfzwptokqofiuorc.supabase.co/functions/v1/sumup-checkout-status",
    })
    .then(({ data }: Readonly<SumUp.Readers.CreateReaderCheckoutResponse>) =>
      Result({ success: true, data, problem: null }),
    )
    .catch(({ error }: Readonly<{ error: SumUp.Readers.Problem }>) =>
      Result({ success: false, data: null, problem: error }),
    );

  if (!success) {
    console.error(problem);
    return Result({ success: false, data: null, problem: { message: "Erreur lors du checkout" } });
  }

  // Récupérer le client Supabase
  const supabase = await createClient();

  const { data: authData, error: authError } = await supabase.auth.getClaims();

  if (!authData || authError) {
    console.error(authError);
    return Result({ success: false, data: null, problem: { title: "Utilisateur non connecté." } });
  }

  const { data: transactionData, error: transactionError } = await supabase.from("transactions").insert({
    user_id: authData.claims.sub,
    sumup_transaction_id: data?.client_transaction_id,
  });

  if (transactionError) {
    console.error(transactionError);
    return Result({ success: false, data: null, problem: { title: "" } });
  }

  return Result({ success: success, data: transactionData, problem: null });
}

// SERVER ACTION FUNCTION
export async function checkoutAction() {
  // Récupérer le TPE associé à l'utilisateur/borne
  const { success, data, problem } = await getReader();

  if (!success) {
    console.error(problem);
    return Result({ success: false, data: null, problem: problem });
  }

  // Créer le checkout
  const { success: checkoutSuccess, data: checkoutData, problem: checkoutProblem } = await checkout(data.tpe_code);

  if (!checkoutSuccess) {
    console.error(checkoutProblem);
    return Result({ success: false, data: null, problem: checkoutProblem });
  }

  return Result({ success: true, data: checkoutData, problem: null });
}
