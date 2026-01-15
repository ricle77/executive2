"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { SumUp } from "@sumup/sdk";

import { createClient } from "@/utils/supabase/server";

const SUMUP_API_KEY = process.env.SUMUP_API_KEY;
const SUMUP_MERCHANT_CODE = process.env.SUMUP_MERCHANT_CODE;

async function getReader(){
    // Récupérer le client Supabase
    const supabase = await createClient();

    if(!supabase){
        return {
            success: false,
            message: "Erreur lors de la connexion à la base de données.",
            data: null,
        };
    }

    const { data, error } = await supabase.auth.getClaims();

    if(!data || error){
        return {
            success: false,
            message: "Utilisateur non connecté.",
            data: null,
        };
    }

    // Récupérer le TPE associé à l'utilisateur/borne
    const { data: reader } = await supabase.from("tpe_associations").select("*").eq("user_id", data.claims.sub).single();

    if(!reader){
        return {
            success: false,
            message: "TPE non trouvé.",
            data: null,
        };
    }

    return {
        success: true,
        message: "TPE trouvé.",
        data: reader,
    };

}

async function checkout(readerId: string) {

    // Variables d'environnement SUMUP
    if(!SUMUP_API_KEY || !SUMUP_MERCHANT_CODE){
        console.error("Configuration SumUp manquante. Veuillez contacter l'administrateur.");
        return {
            success: false,
            message: "Configuration SumUp manquante. Veuillez contacter l'administrateur.",
            data: null,
        };
    }

    // Créer le client SumUp
    const sumupClient = new SumUp({ apiKey: SUMUP_API_KEY });

    if(!sumupClient){
        console.error("Erreur lors de la création du client SumUp.");
        return {
            success: false,
            message: "Erreur lors de la création du client SumUp.",
            data: null,
        };
    }

    // Créer le checkout
    const {success, data, message} = await sumupClient.readers.createCheckout(SUMUP_MERCHANT_CODE, readerId, {
        total_amount: {
            currency: "EUR",
            minor_unit: 2,
            value: 100,
        },
        return_url: "https://eiacrfzwptokqofiuorc.supabase.co/functions/v1/sumup-checkout-status"
    }).then(({data}: Readonly<SumUp.Readers.CreateReaderCheckoutResponse>) => {
        return {
            success: true,
            message: "Checkout réussi.",
            data: data,
        };
    }).catch(({error}: Readonly<{error: SumUp.Readers.Problem}>) => {
        console.error(error);
        return {
            success: false,
            message: "Erreur lors du checkout.",
            data: null,
        };
    });

    if(!success){
        return {
            success: false,
            message: message,
            data: null,
        };
    }

    // Récupérer le client Supabase
    const supabase = await createClient();

    if(!supabase){
        return {
            success: false,
            message: "Erreur lors de la connexion à la base de données.",
            data: null,
        };
    }

    const { data: userData, error: userError } = await supabase.auth.getClaims();
    
    if(!userData || userError){
        return {
            success: false,
            message: "Utilisateur non connecté.",
            data: null,
        };
    }

    const {data: transactionData, error: transactionError} = await supabase.from("transactions").insert({
        user_id: userData.claims.sub,
        sumup_transaction_id: data?.client_transaction_id,
    });

    if(transactionError){
        console.error(transactionError);
        return {
            success: false,
            message: transactionError.message,
            data: null,
        };
    }

    return {
        success: success,
        message: message,
        data: data,
    };
}

// SERVER ACTION FUNCTION
export async function checkoutAction() {
    // Récupérer le TPE associé à l'utilisateur/borne
    const { success, message, data } = await getReader();
    if(!success){
        console.error(message);
        return {
            success: false,
            message: message,
            data: null,
        };
    }
    
    // Créer le checkout
    const { success: checkoutSuccess, message: checkoutMessage, data : checkoutData } = await checkout(data.tpe_code);
        
    if (!checkoutSuccess){
         console.error(checkoutMessage);
        return {
            success: false,
            message: checkoutMessage,
            data: null,
        };
    }

    return {
        success: true,
        message: "En attente du paiement...",
        data: checkoutData,
    };
}