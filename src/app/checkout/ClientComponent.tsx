"use client";

import { use, useEffect, useMemo, useState } from "react";
import type { Result } from "@/utils/functions/result";
import { createClient } from "@/utils/supabase/client";

type TransactionStatus = "pending" | "success" | "failed";

type ClientComponentProps = {
  dataPromise: Promise<ReturnType<typeof Result>>;
};

const supabase = createClient();

export default function ClientComponent({ dataPromise }: Readonly<ClientComponentProps>): React.ReactNode {
  const { success, data, problem } = use(dataPromise);
  const [status, setStatus] = useState<TransactionStatus>("pending");

  useEffect(() => {
    const channel = supabase
      .channel(`transactions`, { config: { private: true } })
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "transactions", filter: `sumup_transaction_id=eq.${data.client_transaction_id}`}, (response) => {

        console.log(response);
        // Dans chaque vérification, on retourne un Result + log error ?

        const eventType = response.eventType;
        if(eventType !== "UPDATE") {
          return;
        }

        const { status, sumup_transaction_id } = response.new;
        if(!sumup_transaction_id) {
          return;
        }

        if(sumup_transaction_id !== data.client_transaction_id) {
          return;
        }

        switch(status) {
          case "PENDING":
            setStatus("pending");
            break;
          case "SUCCESS":
            setStatus("success");
            break;
          case "FAILED":
            setStatus("failed");
            break;
          default:
            console.error("Statut inconnu:", status); // Est-ce qu'on retourne un Result + log error ?
            break;
        }

      })
      .subscribe();

    return () => {
      channel.unsubscribe();
    };
  }, []);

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
