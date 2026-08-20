"use client";

import { useEffect, useState } from "react";
import { useScrollPosition } from "@/hooks/useScroll";
import { company } from "@/data/company";

export function MobileCTABar() {
  const scrollY = useScrollPosition();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(scrollY > 300);
  }, [scrollY]);

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 px-4 pb-4 pt-2 sm:hidden safe-area-bottom animate-fade-up"
      role="status"
      aria-live="polite"
      aria-label="Ações rápidas"
    >
      <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
        <a
          href={company.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary flex h-12 items-center justify-center gap-2 text-sm"
          aria-label="Chamar no WhatsApp"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
          </svg>
          WhatsApp
        </a>
        <a
          href="#orcamento"
          className="btn-secondary flex h-12 items-center justify-center gap-2 text-sm"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" x2="16" y1="13" y2="17" />
            <line x1="8" x2="8" y1="13" y2="17" />
            <line x1="8" x2="16" y1="9" y2="9" />
          </svg>
          Orçamento
        </a>
      </div>
    </div>
  );
}
