import { redirect } from "next/navigation";

import { Failure, Success } from "@/utils/functions/result";
import { createClient } from "@/utils/supabase/server";
import SumUp from "@sumup/sdk";

async function truc() {
  // AUTH GUARD
  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getClaims();

  if (!authData || authError) {
    console.log(authError);
    redirect("/login");
  }

  // GET READER
  const { data: readerData, error: readerError } = await supabase
    .from("tpe_associations")
    .select("tpe_code")
    .eq("user_id", authData.claims.sub)
    .single();

  if (!readerData || readerError) {
    console.log(readerError);
    return Failure(readerError);
  }

  // CREATE CHECKOUT
  const sumup = new SumUp({ apiKey: process.env.SUMUP_API_KEY });

  try {
    const { data } = await sumup.readers.createCheckout(process.env.SUMUP_MERCHANT_CODE!, readerData.tpe_code, {
      total_amount: { currency: "EUR", minor_unit: 2, value: 100 },
      return_url: `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/sumup-checkout-status`,
    });

    // return Success(data);
  } catch (error) {
    console.log(error);
    return Failure(new Error("Erreur lors de la création du paiment"));
  }

  redirect("/payment");
}
