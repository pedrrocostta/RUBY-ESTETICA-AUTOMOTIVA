"use client";

import { ChevronUp } from "lucide-react";
import { useScrollPosition } from "@/hooks/useScroll";
import { cn } from "@/lib/utils";

export function ScrollToTop() {
  const scrollY = useScrollPosition();
  const visible = scrollY > 600;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className={cn(
        "fixed bottom-6 left-4 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-ink-card border border-white/5 shadow-lg transition-all duration-300 sm:bottom-24 sm:left-6 animate-fade-up",
        "hover:bg-ink-dark hover:border-ruby/30 hover:shadow-ruby/10 active:scale-95",
      )}
      aria-label="Voltar ao topo"
    >
      <ChevronUp className="h-6 w-6 text-mist-white" aria-hidden="true" />
    </button>
  );
}
