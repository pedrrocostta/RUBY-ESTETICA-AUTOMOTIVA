import type { Metadata, Viewport } from "next";
import { Inter, Oxanium } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { WhatsAppFloat } from "@/components/shared/WhatsAppFloat";
import { company } from "@/data/company";
import "./globals.css";

const oxanium = Oxanium({
  subsets: ["latin"],
  variable: "--font-oxanium",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://rubyesteticaautomotiva.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ruby Estética Automotiva | Detalhamento em Contagem",
    template: "%s | Ruby Estética Automotiva",
  },
  description:
    "Lavagem detalhada, higienização, polimento, proteção de pintura e restauração automotiva em Contagem, MG. Solicite seu orçamento pelo WhatsApp.",
  keywords: [
    "estética automotiva Contagem",
    "detalhamento automotivo Contagem",
    "polimento de pintura Contagem",
    "higienização interna de veículos",
    "lavagem detalhada",
    "proteção de pintura",
    "Ruby Estética Automotiva",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: company.name,
    title: "Ruby Estética Automotiva | Detalhamento em Contagem",
    description:
      "Lavagem detalhada, higienização, polimento, proteção de pintura e restauração automotiva em Contagem, MG. Solicite seu orçamento pelo WhatsApp.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ruby Estética Automotiva | Detalhamento em Contagem",
    description:
      "Lavagem detalhada, higienização, polimento, proteção de pintura e restauração automotiva em Contagem, MG.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050505",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${oxanium.variable} ${inter.variable}`}>
      <body className="bg-ink-black text-mist-white font-body antialiased">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-ruby focus:px-4 focus:py-2 focus:text-white"
        >
          Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo" tabIndex={-1}>{children}</main>
        <Footer />
        <WhatsAppFloat />
        <ScrollToTop />
      </body>
    </html>
  );
}
