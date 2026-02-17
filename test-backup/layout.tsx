import "@/styles/globals.css";

import type { Metadata } from "next";

import HeaderComponent from "@/components/HeaderComponent";
import ServiceWorkerRegistration from "@/components/ServiceWorkerRegistration";
import WeglotInitialization from "@/components/WeglotInitialization";
import { manrope } from "@/styles/fonts";

export const metadata: Metadata = {
  title: "Executive Transfers",
  description: "Description",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" data-theme="light">
      <body className={`${manrope.className} antialiased bg-zinc-900`}>
        <header className="w-full h-30 pt-8">
          <HeaderComponent />
        </header>

        <main>{children}</main>

        <ServiceWorkerRegistration />
        <WeglotInitialization />
      </body>
    </html>
  );
}
