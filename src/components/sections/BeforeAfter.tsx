"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useIntersectionObserver";

type ResultPanel = {
  id: string;
  src: string;
  alt: string;
  label: string;
};

const resultPanels: ResultPanel[] = [
  { id: "resultado-01", src: "/images/before-after/IMG_0464.PNG", alt: "Comparação real de limpeza de banco registrada pela Ruby", label: "Resultado 1" },
  { id: "resultado-02", src: "/images/before-after/IMG_0465.PNG", alt: "Comparação real de limpeza de cinto de segurança registrada pela Ruby", label: "Resultado 2" },
  { id: "resultado-03", src: "/images/before-after/IMG_0481.PNG", alt: "Comparação real de limpeza de acabamentos internos registrada pela Ruby", label: "Resultado 3" },
  { id: "resultado-04", src: "/images/before-after/IMG_0482.PNG", alt: "Comparação real de limpeza de fecho do cinto registrada pela Ruby", label: "Resultado 4" },
  { id: "resultado-05", src: "/images/before-after/IMG_0483.PNG", alt: "Comparação real de limpeza de peça interna registrada pela Ruby", label: "Resultado 5" },
  { id: "resultado-06", src: "/images/before-after/IMG_0484.PNG", alt: "Comparação real de restauração de farol registrada pela Ruby", label: "Resultado 6" },
  { id: "resultado-07", src: "/images/before-after/IMG_0485.PNG", alt: "Comparação real de restauração de farol registrada pela Ruby", label: "Resultado 7" },
];

function ComparisonBadges() {
  return (
    <div className="pointer-events-none absolute inset-x-3 top-3 z-10 flex flex-wrap items-center gap-2">
      <span className="rounded-full border border-white/25 bg-black/70 px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-mist-white backdrop-blur">
        Antes
      </span>
      <span className="rounded-full border border-ruby/50 bg-ruby/90 px-2.5 py-1 text-[0.72rem] font-bold uppercase tracking-[0.12em] text-white backdrop-blur">
        Depois
      </span>
    </div>
  );
}

export function BeforeAfter() {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [pinnedIndex, setPinnedIndex] = useState<number | null>(null);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [selectedPanel, setSelectedPanel] = useState<ResultPanel | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocusedElementRef = useRef<HTMLElement | null>(null);
  const desktopPanelRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const mobilePanelRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (!selectedPanel) return;

    const previouslyFocused = lastFocusedElementRef.current;
    const previousOverflow = document.body.style.overflow;
    const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setSelectedPanel(null);
        return;
      }

      if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [selectedPanel]);

  const openPanel = (panel: ResultPanel, trigger: HTMLElement) => {
    lastFocusedElementRef.current = trigger;
    setSelectedPanel(panel);
  };

  const scrollToMobileIndex = (nextIndex: number) => {
    const clampedIndex = Math.min(Math.max(nextIndex, 0), resultPanels.length - 1);
    const track = mobileTrackRef.current;
    const panel = mobilePanelRefs.current[clampedIndex];
    if (!track || !panel) return;

    track.scrollTo({
      left: panel.offsetLeft,
      behavior: reducedMotion ? "auto" : "smooth",
    });
    setMobileIndex(clampedIndex);
  };

  const syncMobileIndex = () => {
    const track = mobileTrackRef.current;
    if (!track) return;

    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    mobilePanelRefs.current.forEach((panel, index) => {
      if (!panel) return;
      const distance = Math.abs(panel.offsetLeft - track.scrollLeft);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setMobileIndex((currentIndex) => currentIndex === closestIndex ? currentIndex : closestIndex);
  };

  return (
    <section
      id="resultados"
      aria-labelledby="resultados-title"
      className="bg-ink-graphite/35 py-12 sm:py-16 lg:py-[4.5rem]"
    >
      <div className="container-section min-w-0">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-eyebrow">Resultados reais</p>
          <h2 id="resultados-title" className="section-title mt-2 text-mist-white">
            Antes e depois, lado a lado
          </h2>
          <p className="section-copy mx-auto max-w-[56ch]">
            Cada registro abaixo já traz a comparação completa feita durante o serviço.
            Passe o cursor ou toque para expandir e ver o resultado em detalhe.
          </p>
        </div>

        <div
          className="mt-8 hidden min-w-0 gap-3 lg:flex"
          onMouseLeave={() => setActiveIndex(pinnedIndex ?? 0)}
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            const direction = event.key === "ArrowLeft" ? -1 : 1;
            const nextIndex = (activeIndex + direction + resultPanels.length) % resultPanels.length;
            setActiveIndex(nextIndex);
            setPinnedIndex(nextIndex);
            desktopPanelRefs.current[nextIndex]?.focus();
          }}
          role="group"
          aria-label="Resultados antes e depois"
        >
          {resultPanels.map((panel, index) => {
            const isActive = index === activeIndex;
            return (
              <motion.button
                ref={(element) => {
                  desktopPanelRefs.current[index] = element;
                }}
                key={panel.id}
                type="button"
                layout
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={(event) => {
                  if (isActive) {
                    openPanel(panel, event.currentTarget);
                    return;
                  }
                  setActiveIndex(index);
                  setPinnedIndex(index);
                }}
                transition={reducedMotion ? { duration: 0 } : { duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "group relative h-[27rem] min-w-0 shrink-0 overflow-hidden rounded-[1.4rem] border bg-gradient-to-br from-white/[0.06] to-ink-card shadow-[0_18px_50px_rgba(0,0,0,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ruby-light xl:h-[30rem]",
                  isActive ? "flex-[4.6] border-ruby/35" : "flex-[1] border-white/10",
                )}
                aria-label={`${panel.label}: ${panel.alt}`}
                aria-current={isActive ? "true" : undefined}
              >
                <Image
                  src={panel.src}
                  alt={panel.alt}
                  fill
                  loading="lazy"
                  sizes={isActive ? "(max-width: 1279px) 48vw, 520px" : "(max-width: 1279px) 9vw, 110px"}
                  className={cn("transition-opacity duration-300", isActive ? "object-contain p-3" : "object-cover opacity-70")}
                />
                {isActive ? <ComparisonBadges /> : null}
                <span
                  className={cn(
                    "absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/85 to-transparent px-4 pb-3 pt-8 text-left text-[0.82rem] font-semibold text-mist-white",
                    isActive ? "opacity-100" : "opacity-0",
                  )}
                >
                  {panel.label}
                  <Maximize2 className="h-4 w-4 text-ruby-light" aria-hidden="true" />
                </span>
                {!isActive ? (
                  <span className="absolute inset-0 flex items-end justify-center pb-4">
                    <span className="rotate-180 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-mist-white/85 [writing-mode:vertical-rl]">
                      {panel.label}
                    </span>
                  </span>
                ) : null}
              </motion.button>
            );
          })}
        </div>

        <div className="mt-8 min-w-0 lg:hidden">
          <div
            ref={mobileTrackRef}
            onScroll={syncMobileIndex}
            className="no-scrollbar flex max-w-full snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-2 pr-[14%] touch-pan-x sm:pr-[20%] md:pr-[32%]"
            role="group"
            aria-label="Carrossel de resultados antes e depois"
          >
            {resultPanels.map((panel, index) => (
              <button
                ref={(element) => {
                  mobilePanelRefs.current[index] = element;
                }}
                key={panel.id}
                type="button"
                onClick={(event) => openPanel(panel, event.currentTarget)}
                onKeyDown={(event) => {
                  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                  event.preventDefault();
                  const direction = event.key === "ArrowLeft" ? -1 : 1;
                  const nextIndex = Math.min(Math.max(index + direction, 0), resultPanels.length - 1);
                  scrollToMobileIndex(nextIndex);
                  mobilePanelRefs.current[nextIndex]?.focus();
                }}
                className="relative aspect-[3/4] w-[86%] shrink-0 snap-start overflow-hidden rounded-[1.4rem] border border-white/10 bg-gradient-to-br from-white/[0.06] to-ink-card p-2 shadow-[0_18px_45px_rgba(0,0,0,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ruby-light sm:w-[80%] md:w-[68%] md:max-w-[34rem]"
                aria-label={`${panel.label}: ${panel.alt}`}
                aria-current={mobileIndex === index ? "true" : undefined}
              >
                <Image
                  src={panel.src}
                  alt={panel.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 639px) 86vw, (max-width: 767px) 80vw, 544px"
                  className="object-contain p-1"
                />
                <ComparisonBadges />
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/85 to-transparent px-4 pb-3 pt-8 text-left text-sm font-semibold text-mist-white">
                  <span>{panel.label}</span>
                  <Maximize2 className="h-4 w-4 text-ruby-light" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => scrollToMobileIndex(mobileIndex - 1)}
              disabled={mobileIndex === 0}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-mist-white transition-colors hover:border-ruby/40 disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ruby-light"
              aria-label="Resultado anterior"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <p className="min-w-16 text-center text-sm font-semibold tabular-nums text-mist-white/85" aria-live="polite">
              {mobileIndex + 1} de {resultPanels.length}
            </p>
            <button
              type="button"
              onClick={() => scrollToMobileIndex(mobileIndex + 1)}
              disabled={mobileIndex === resultPanels.length - 1}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-mist-white transition-colors hover:border-ruby/40 disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ruby-light"
              aria-label="Próximo resultado"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {selectedPanel ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-2 backdrop-blur-sm sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedPanel.label} ampliado`}
          onPointerDown={(event) => {
            if (event.target === event.currentTarget) setSelectedPanel(null);
          }}
        >
          <div className="relative h-[calc(100dvh-1rem)] w-[calc(100vw-1rem)] max-w-full overflow-hidden rounded-2xl border border-white/15 bg-ink-black shadow-2xl sm:h-[min(92dvh,900px)] sm:w-[min(94vw,768px)]">
            <Image
              src={selectedPanel.src}
              alt={`${selectedPanel.alt} ampliada`}
              fill
              sizes="(max-width: 768px) calc(100vw - 16px), 768px"
              className="object-contain p-2 sm:p-3"
              priority
            />
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setSelectedPanel(null)}
              className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/75 text-white backdrop-blur transition-colors hover:bg-ruby focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ruby-light"
              aria-label="Fechar resultado ampliado"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
