import { connection } from "next/server";
import { Suspense } from "react";
import { createLogipaxClient } from "@/utils/Logipax";
import SharedRideClient from "./SharedRideClient";

// 🚧 Needs a rework due to change in mechanism
export default async function SharedRidePage() {
  return <SharedRideClient />;
}
