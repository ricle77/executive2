import { connection } from "next/server";
import { Suspense } from "react";
import { createLogipaxClient } from "@/utils/Logipax";
import SharedRideClient from "./SharedRideClient";

export default async function SharedRidePage() {
  await connection();
  const productPromise = createLogipaxClient().then((client) => client.get_produit());
  const vehiclesPromise = createLogipaxClient().then((client) => client.get_typevh());

  return (
    <Suspense fallback={<div>Chargement...</div>}>
      <SharedRideClient productPromise={productPromise} vehiclesPromise={vehiclesPromise} />
    </Suspense>
  );
}
