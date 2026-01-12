import { Suspense } from "react";

import { createLogipaxClient } from "@/utils/Logipax";
import SharedRideClient from "./SharedRideClient";

export default async function SharedRidePage() {
  const productPromise = createLogipaxClient().then((client) => client.get_produit());

  return (
    <Suspense fallback={<div>Chargement...</div>}>
      <SharedRideClient productPromise={productPromise} />
    </Suspense>
  );
}
