import type { Metadata } from "next";
import "@/styles/globals.css";
import { manrope } from "@/styles/fonts";
import Header from "@/components/Header";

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
      <body className={`antialiased pt-28 bg-zinc-900 ${manrope.className}`}>
        <Header />
        {children}
      </body>
    </html>
  );
}
