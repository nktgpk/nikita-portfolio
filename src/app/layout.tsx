
import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import SiteShell from "@/components/SiteShell";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: "Nikita Gapko — Filmmaker",
  description: "Selected film and visual storytelling projects by Nikita Gapko.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={cormorant.variable}>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
