import "server-only";

import { readdir } from "node:fs/promises";
import path from "node:path";
import type { CoverflowImage } from "@/components/ui/CoverflowGallery";

const PHOTO_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp"]);

const naturalCollator = new Intl.Collator("pt-BR", {
  numeric: true,
  sensitivity: "base",
});

export async function getHeroImages(): Promise<CoverflowImage[]> {
  const heroDirectory = path.join(process.cwd(), "public", "images", "hero");
  const entries = await readdir(heroDirectory, { withFileTypes: true });

  return entries
    .filter((entry) => {
      if (!entry.isFile() || entry.name.startsWith(".")) return false;
      const extension = path.extname(entry.name).toLowerCase();
      return PHOTO_EXTENSIONS.has(extension) && !entry.name.toLowerCase().includes("logo");
    })
    .sort((first, second) => naturalCollator.compare(first.name, second.name))
    .map((entry, index) => ({
      src: `/images/hero/${entry.name}`,
      alt: `Fotografia real de trabalho da Ruby Estética Automotiva ${index + 1}`,
    }));
}
