"use client";

import { use, useEffect, useMemo, useState } from "react";
import { createClient } from "@/utils/supabase/client";

type TransactionStatus = "pending" | "success" | "failed";

type ClientComponentProps = {
  dataPromise: Promise<{ success: boolean; message: string; data: unknown }>;
};

export default function ClientComponent({ dataPromise }: Readonly<ClientComponentProps>): React.ReactNode {
  const { success, message, data } = use(dataPromise);

  // @ts-expect-error
  const clientTransactionId = data?.client_transaction_id;

  const supabase = useMemo(() => createClient(), []);
  const [status, setStatus] = useState<TransactionStatus>("pending");

  useEffect(() => {
    // Ne pas créer le channel si clientTransactionId n'existe pas
    if (!clientTransactionId) {
      console.error("clientTransactionId n'est pas disponible");
      return;
    }

    const channelName = `transaction-${clientTransactionId}`;
    console.log("Création du channel:", channelName, "pour transaction:", clientTransactionId);

    const channel = supabase
      .channel(channelName)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "transactions",
          filter: `sumup_transaction_id=eq.${clientTransactionId}`, // Ecoute que transaction en cours
        },
        (payload) => {
          console.log("🔔 Événement Realtime reçu:", payload);
        },
      )
      .subscribe((subscribeStatus) => {
        console.log("📡 Statut de la souscription:", subscribeStatus);
        if (subscribeStatus === "SUBSCRIBED") {
          console.log("✅ Channel souscrit avec succès");
        }
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [clientTransactionId, supabase]);

  return (
    <div>
      <h1 className="text-2xl font-bold">
        {status === "pending" && <p>💳 Paiement en attente...</p>}
        {status === "success" && <p className="text-green-600">✅ Paiement accepté</p>}
        {status === "failed" && <p className="text-red-600">❌ Paiement refusé</p>}
      </h1>
    </div>
  );
}
