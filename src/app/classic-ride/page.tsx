import { connection } from "next/server";
import { Suspense } from "react";

import { createLogipaxClient } from "@/utils/Logipax";
import ClassicRideClient from "./ClassicRideClient";

export default async function ClassicRidePage() {
  await connection();
  const vehiclesPromise = createLogipaxClient().then((client) => client.get_typevh());

  return (
    <Suspense fallback={<div>Chargement...</div>}>
      <ClassicRideClient vehiclesPromise={vehiclesPromise} />
    </Suspense>
  );
}
