import "@/styles/globals.css";

import type { Metadata } from "next";
import Script from "next/script";
import Header from "@/components/Header";
import ServiceWorkerRegistration from "@/components/ServiceWorkerRegistration";
import { manrope } from "@/styles/fonts";

export const metadata: Metadata = {
  title: "Executive Transfers",
  description: "Description",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className={`antialiased bg-zinc-900 ${manrope.className}`}>
        {/* Service worker is registrated here */}
        <ServiceWorkerRegistration />

        {/* Here is the actual content */}
        <Header />
        {children}
      </body>
    </html>
  );
}
