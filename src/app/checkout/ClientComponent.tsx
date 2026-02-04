"use client";

import { useEffect, useRef } from "react";
import { useCheckout } from "@/hooks/useCheckout";
import { createClient } from "@/utils/supabase/client";

const supabase = createClient();

type TransactionPayload = {
  new: {
    id: string;
    status: "pending" | "success" | "failed";
  };
};

type ClientComponentProps = {
  amountInCents: number;
};

export default function ClientComponent({ amountInCents }: Readonly<ClientComponentProps>): React.ReactNode {
  const { status, data, error, startCheckout, retry, canRetry, remainingRetries } = useCheckout(amountInCents);
  const hasStarted = useRef(false);

  // Start checkout on mount
  useEffect(() => {
    if (!hasStarted.current) {
      hasStarted.current = true;
      startCheckout();
    }
  }, [startCheckout]);

  // Subscribe to transaction updates
  useEffect(() => {
    if (status !== "success" || !data?.clientTransactionId) return;

    const channel = supabase
      .channel(`transaction-${data.clientTransactionId}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "transactions",
          filter: `sumup_transaction_id=eq.${data.clientTransactionId}`,
        },
        (payload: { new: TransactionPayload["new"] }) => {
          const newStatus = payload.new.status;
          if (newStatus === "success") {
            // TODO: Redirect to success page or show success UI
            console.log("Payment successful!");
          } else if (newStatus === "failed") {
            // Transaction failed on backend - allow retry
            console.log("Payment failed on backend");
          }
        },
      )
      .subscribe();

    return () => {
      channel.unsubscribe();
    };
  }, [status, data?.clientTransactionId]);

  // Loading state
  if (status === "loading") {
    return (
      <div className="flex flex-col items-center gap-4 p-6">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />
        <h2 className="text-xl font-semibold text-gray-800">Initialisation du paiement...</h2>
        <p className="text-gray-500">Veuillez patienter</p>
      </div>
    );
  }

  // Retrying state
  if (status === "retrying") {
    return (
      <div className="flex flex-col items-center gap-4 p-6">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-amber-500" />
        <h2 className="text-xl font-semibold text-gray-800">Nouvelle tentative en cours...</h2>
        <p className="text-gray-500">Tentative {4 - remainingRetries} sur 3</p>
      </div>
    );
  }

  // Success state - waiting for payment on terminal
  if (status === "success" && data) {
    return (
      <div className="flex flex-col items-center gap-4 p-6">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-xl font-semibold text-gray-800">Paiement prêt</h2>
        <p className="text-center text-gray-500">Veuillez procéder au paiement sur le terminal</p>
        <p className="text-2xl font-bold text-gray-900">{(amountInCents / 100).toFixed(2)} €</p>
      </div>
    );
  }

  // Failed state
  if (status === "failed") {
    return (
      <div className="flex flex-col items-center gap-4 p-6">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
          <svg className="h-8 w-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
        <h2 className="text-xl font-semibold text-gray-800">Échec du paiement</h2>
        <p className="text-center text-gray-500">{error}</p>

        {canRetry ? (
          <div className="flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={retry}
              className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-700"
            >
              Réessayer
            </button>
            <p className="text-sm text-gray-400">{remainingRetries} tentative(s) restante(s)</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <p className="text-sm text-red-500">Nombre maximum de tentatives atteint</p>
            <a href="/" className="text-blue-600 underline hover:text-blue-800">
              Retour à l&apos;accueil
            </a>
          </div>
        )}
      </div>
    );
  }

  // Idle state (should not normally be visible)
  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <p className="text-gray-500">Préparation du paiement...</p>
    </div>
  );
}
