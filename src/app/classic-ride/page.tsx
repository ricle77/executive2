import { connection } from "next/server";
import { Suspense } from "react";

import ClassicRideClient from "./ClassicRideClient";

export default async function ClassicRidePage() {
  await connection();

  return (
    <Suspense fallback={<div>Chargement...</div>}>
      <ClassicRideClient />
    </Suspense>
  );
}
