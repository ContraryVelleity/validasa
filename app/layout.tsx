import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { StoreProvider } from "@/lib/store";
import { GsapMicroAll, GsapCardStagger } from "@/components/gsap";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-geist",
  display: "swap",
});
const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://validasa.id"),
  title: "VALIDASA — Laboratorium Validasi Citarasa",
  description:
    "Uji ide rasa ke target pasar sebelum produksi massal. Survei menjadi keputusan: lanjut, sesuaikan, atau batalkan. Rasa yang dibaca, bukan ditebak.",
  openGraph: {
    title: "VALIDASA — Rasa yang dibaca, bukan ditebak",
    description:
      "Laboratorium validasi citarasa untuk UMKM F&B. Uji rasa, harga, dan konsep ke target pasar sebelum biaya produksi membesar.",
    images: ["/logo-validasa.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${geist.variable} ${geistMono.variable} bg-paper text-ink font-body antialiased`}
      >
        <StoreProvider>
          <GsapMicroAll />
          <GsapCardStagger />
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
