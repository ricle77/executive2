"use client";

import { Suspense, use, useEffect, useRef, useState, useCallback } from "react";
import {
  type CheckoutResult as CheckoutActionResult,
  checkoutAction,
  sendConfirmationEmail,
} from "@/app/checkout/action";
import { useRideOrderDispatch, useRideOrderState } from "@/contexts/RideOrderContext";
import { createClient } from "@/utils/supabase/client";

const MAX_RETRIES = 3;
const RETRY_DELAYS = [1000, 2000, 4000];

type TransactionPayload = {
  new: {
    id: string;
    status: "PENDING" | "SUCCEEDED" | "FAILED";
  };
};

function CheckoutLoadingSpinner() {
  return (
    <div className="flex flex-col items-center gap-4 p-16">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-zinc-200 border-t-[#DBAE06]" />
      <h2 className="text-3xl font-semibold text-zinc-900">Initialisation du paiement...</h2>
      <p className="text-2xl text-zinc-500">Veuillez patienter</p>
    </div>
  );
}

function CheckoutResult({ checkoutPromise }: { checkoutPromise: Promise<CheckoutActionResult> }) {
  const result = use(checkoutPromise);
  const dispatch = useRideOrderDispatch();
  const dispatched = useRef(false);

  useEffect(() => {
    if (dispatched.current) return;
    dispatched.current = true;

    if (result.success) {
      dispatch({
        type: "CHECKOUT_STARTED",
        clientTransactionId: result.data.clientTransactionId,
      });
    } else {
      dispatch({ type: "CHECKOUT_FAILED", error: result.error.message });
    }
  }, [result, dispatch]);

  if (!result.success) {
    return <CheckoutFailed error={result.error.message} />;
  }

  return <CheckoutTerminalWaiting clientTransactionId={result.data.clientTransactionId} />;
}

function CheckoutTerminalWaiting({ clientTransactionId }: { clientTransactionId: string }) {
  const { amount } = useRideOrderState();
  const dispatch = useRideOrderDispatch();
  const [terminalStatus, setTerminalStatus] = useState<"waiting" | "success" | "failed">("waiting");

  useEffect(() => {
    const supabase = createClient();
    const channel = supabase
      .channel(`transactions`, { config: { private: true } })
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "transactions",
          filter: `sumup_transaction_id=eq.${clientTransactionId}`,
        },
        (payload: { new: TransactionPayload["new"] }) => {
          console.log("listener: ", payload);
          const newStatus = payload.new.status;

          if (newStatus === "SUCCEEDED") {
            const customerFirstnameInput = document.querySelector('input[name="first_name"]') as HTMLInputElement;
            const customerLastnameInput = document.querySelector('input[name="last_name"]') as HTMLInputElement;
            const customerEmailInput = document.querySelector('input[name="email"]') as HTMLInputElement;
            const rideDepartInput = document.querySelector('input[name="depart"]') as HTMLInputElement;
            const rideDestinationInput = document.querySelector('input[name="destination"]') as HTMLInputElement;
            const rideDateTimeInput = document.querySelector('input[name="date_time"]') as HTMLInputElement;
            const rideDateTimeReturnInput = document.querySelector(
              'input[name="date_time_return"]',
            ) as HTMLInputElement;

            sendConfirmationEmail(
              {
                firstname: customerFirstnameInput.value,
                lastname: customerLastnameInput.value,
                email: customerEmailInput.value,
              },
              {
                depart: rideDepartInput.value,
                destination: rideDestinationInput.value,
                date_time: rideDateTimeInput.value, // string
                date_time_return: rideDateTimeReturnInput.value || null,
              },
            );

            setTerminalStatus("success");
            dispatch({ type: "CHECKOUT_SUCCESS" });
          } else if (newStatus === "FAILED") {
            setTerminalStatus("failed");
            dispatch({
              type: "CHECKOUT_FAILED",
              error: "Le paiement a échoué sur le terminal.",
            });
          }
        },
      )
      .subscribe();

    return () => {
      channel.unsubscribe();
    };
  }, [clientTransactionId, dispatch]);

  if (terminalStatus === "success") {
    return (
      <div className="flex flex-col items-center gap-4 p-16">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-3xl font-semibold text-zinc-900">Paiement réussi</h2>
      </div>
    );
  }

  if (terminalStatus === "failed") {
    return <CheckoutFailed error="Le paiement a échoué sur le terminal." />;
  }

  return (
    <div className="flex flex-col items-center gap-4 p-16">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
        <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h2 className="text-3xl font-semibold text-zinc-900">Veuillez suivre les instructions sur le terminal</h2>
    </div>
  );
}

function CheckoutFailed({ error }: { error: string }) {
  const { retryCount, amount } = useRideOrderState();
  const dispatch = useRideOrderDispatch();
  const [retryPromise, setRetryPromise] = useState<Promise<CheckoutActionResult> | null>(null);

  const canRetry = retryCount < MAX_RETRIES;
  const remainingRetries = MAX_RETRIES - retryCount;

  const handleRetry = () => {
    if (!amount || !canRetry) return;

    dispatch({ type: "RETRY" });
    const delayMs = RETRY_DELAYS[retryCount] ?? RETRY_DELAYS[RETRY_DELAYS.length - 1];
    const promise = new Promise<CheckoutActionResult>((resolve) => {
      setTimeout(async () => {
        const result = await checkoutAction(Math.round(amount * 100));
        resolve(result);
      }, delayMs);
    });

    setRetryPromise(promise);
  };

  if (retryPromise) {
    return (
      <Suspense
        fallback={
          <div className="flex flex-col items-center gap-4 p-16">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-zinc-200 border-t-amber-500" />
            <h2 className="text-3xl font-semibold text-zinc-900">Nouvelle tentative en cours...</h2>
            <p className="text-2xl text-zinc-500">
              Tentative {retryCount + 1} sur {MAX_RETRIES}
            </p>
          </div>
        }
      >
        <CheckoutResult checkoutPromise={retryPromise} />
      </Suspense>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 p-16">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
        <svg className="h-8 w-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </div>
      <h2 className="text-3xl font-semibold text-zinc-900">Échec du paiement</h2>
      <p className="text-center text-2xl text-zinc-500">{error}</p>

      {canRetry ? (
        <div className="flex flex-col items-center gap-4">
          <button type="button" onClick={handleRetry} className="btn-primary">
            Réessayer
          </button>
          <p className="text-xl text-zinc-400">{remainingRetries} tentative(s) restante(s)</p>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4">
          <p className="text-xl text-red-500">Nombre maximum de tentatives atteint</p>
          <a href="/" className="text-2xl text-[#DBAE06] underline">
            Retour à l&apos;accueil
          </a>
        </div>
      )}
    </div>
  );
}

export default function RideStepPayment() {
  const { currentStep, amount } = useRideOrderState();
  const [checkoutPromise, setCheckoutPromise] = useState<Promise<CheckoutActionResult> | null>(null);

  useEffect(() => {
    if (currentStep !== "payment") {
      setCheckoutPromise(null);
      return;
    }
    if (!amount || checkoutPromise) return;

    // amount is in euros from Logipax, checkoutAction expects cents
    setCheckoutPromise(checkoutAction(Math.round(amount * 100)));
  }, [currentStep, amount, checkoutPromise]);

  return (
    <div className={currentStep === "payment" ? "h-full" : "hidden"}>
      <div className="h-full flex flex-col items-center justify-center">
        <Suspense fallback={<CheckoutLoadingSpinner />}>
          {checkoutPromise ? (
            <CheckoutResult checkoutPromise={checkoutPromise} />
          ) : (
            <div className="flex flex-col items-center gap-4 p-16">
              <p className="text-2xl text-zinc-500">Préparation du paiement...</p>
            </div>
          )}
        </Suspense>
      </div>
    </div>
  );
}
