import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "2BD — Unified AI Inference & Direct API Pricing",
  description:
    "Access Claude Fable 5.2, GPT-6.3 Astra, Gemini 4 Carbon, and leading image generation APIs at 1:1 official pricing. Trusted by 600+ monthly customers handling 50k+ daily requests.",
  keywords: [
    "2BD",
    "AI inference",
    "Claude Fable 5.2 API",
    "GPT-6.3 Astra API",
    "Gemini 4 Carbon API",
    "image generation API",
    "client side developer tools",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark`}>
      <body className="min-h-screen bg-obsidian-950 font-sans text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}
