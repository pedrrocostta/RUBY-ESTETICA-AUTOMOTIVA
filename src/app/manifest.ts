import { company } from "@/data/company";

export default function manifest() {
  return {
    name: company.name,
    short_name: company.shortName,
    description:
      "Lavagem detalhada, higienização, polimento, proteção de pintura e restauração automotiva em Contagem, MG.",
    start_url: "/",
    display: "standalone",
    background_color: "#050505",
    theme_color: "#D80012",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any maskable",
      },
    ],
  };
}
