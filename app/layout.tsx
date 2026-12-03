import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "./components/WhatsAppButton";
import AuraLineAIAssistant from "./components/AuraLineAIAssistant";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-montserrat",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "AuraLine Design Consultants | Bespoke Interior & Architecture",
  description: "Bespoke Interior Design & Architectural Consultancy",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${inter.variable}`}>
      <body className="bg-neutral-950 text-white antialiased selection:bg-white/20">
        {children}
        <AuraLineAIAssistant />
        <WhatsAppButton />
      </body>
    </html>
  );
}