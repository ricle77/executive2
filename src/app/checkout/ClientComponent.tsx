"use client";

import { use, useEffect, useMemo, useState } from "react";
import type { Result } from "@/utils/functions/result";
import { createClient } from "@/utils/supabase/client";

type TransactionStatus = "PENDING" | "SUCCESS" | "FAILED";

type ClientComponentProps = {
  dataPromise: Promise<ReturnType<typeof Result>>;
};

const supabase = createClient();

export default function ClientComponent({ dataPromise }: Readonly<ClientComponentProps>): React.ReactNode {
  const { success, data, problem } = use(dataPromise);
  const [status, setStatus] = useState<TransactionStatus>("PENDING");

  useEffect(() => {
    const channel = supabase
      .channel(`transactions`, { config: { private: true } })
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "transactions", filter: `sumup_transaction_id=eq.${data.client_transaction_id}`}, (response) => {

        console.log(response);

        const { status, sumup_transaction_id } = response.new;

        // Peut-etre overkill
        if(!sumup_transaction_id) { 
          return;
        }

        setStatus(status);
      })
      .subscribe();

    return () => {
      channel.unsubscribe();
    };
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold">
        {status === "PENDING" && <p>💳 Paiement en attente...</p>}
        {status === "SUCCESS" && <p className="text-green-600">✅ Paiement accepté</p>}
        {status === "FAILED" && <p className="text-red-600">❌ Paiement refusé</p>}
      </h1>
    </div>
  );
}
