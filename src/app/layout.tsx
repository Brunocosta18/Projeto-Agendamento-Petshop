import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mundo Pet · Agenda de Atendimentos",
  description:
    "Sistema de agendamento para pet shop com tema dark, validação estrita e prevenção de conflitos de horário.",
  keywords: [
    "Mundo Pet",
    "pet shop",
    "agendamento",
    "banho e tosa",
    "veterinário",
    "React",
    "Next.js",
    "TypeScript",
  ],
  authors: [{ name: "Mundo Pet" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // A classe "dark" é forçada no <html> porque o design inteiro do Mundo Pet
  // foi concebido para tema dark. next-themes não é necessário aqui.
  return (
    <html lang="pt-BR" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-950 text-slate-100`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
