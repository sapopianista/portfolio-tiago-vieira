import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Tiago Vieira — Software Developer | Portfólio",
  description:
    "Portfólio interativo 3D de Tiago Vieira — Desenvolvedor de Software em Caraguatatuba, SP. Web, Sistemas e Tecnologia.",
  keywords: [
    "Tiago Vieira",
    "Software Developer",
    "Desenvolvedor de Software",
    "Portfólio",
    "TI",
    "Caraguatatuba",
    "Web",
    "React",
    "Next.js",
  ],
  authors: [{ name: "Tiago Vieira" }],
  openGraph: {
    title: "Tiago Vieira — Software Developer",
    description:
      "Portfólio interativo 3D focado em desenvolvimento web, sistemas e soluções tecnológicas.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg text-fg antialiased selection:bg-accent selection:text-zinc-950">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
