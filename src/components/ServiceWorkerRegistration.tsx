"use client";

import { useEffect } from "react";

export default function ServiceWorkerRegistration() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then(() => console.log("SW enregistré"))
        .catch(() => console.log("Erreur SW"));
    }
  }, []);

  return null;
}
