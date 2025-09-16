import "@/styles/globals.css";
import { manrope } from "@/styles/fonts";

import type { Metadata } from "next";

import Header from "@/components/Header";
import ServiceWorkerRegistration from "@/components/ServiceWorkerRegistration";

export const metadata: Metadata = {
  title: "Executive Transfers",
  description: "Description",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
