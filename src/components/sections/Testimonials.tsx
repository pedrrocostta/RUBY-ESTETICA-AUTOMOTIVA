"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { Marquee } from "@/components/ui/Marquee";

const feedbackImages = [
  "/images/testimonials/IMG_0488.PNG",
  "/images/testimonials/IMG_0489.PNG",
  "/images/testimonials/IMG_0490.PNG",
  "/images/testimonials/IMG_0491.PNG",
] as const;

export function Testimonials() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocusedElementRef = useRef<HTMLElement | null>(null);
  const marqueeDuration = Math.min(70, Math.max(56, feedbackImages.length * 15));

  useEffect(() => {
    if (!selectedImage) return;

    const previouslyFocused = lastFocusedElementRef.current;
    const previousOverflow = document.body.style.overflow;
    const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setSelectedImage(null);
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
  }, [selectedImage]);

  const openImage = (src: string, trigger: HTMLElement) => {
    lastFocusedElementRef.current = trigger;
    setSelectedImage(src);
  };

  return (
    <section
      id="depoimentos"
      aria-labelledby="depoimentos-title"
      className="overflow-hidden bg-ink-graphite/35 py-12 sm:py-16 lg:py-[4.5rem]"
    >
      <div className="container-section">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-eyebrow">Feedbacks reais</p>
          <h2 id="depoimentos-title" className="section-title mt-2 text-mist-white">
            O que nossos clientes dizem
          </h2>
          <p className="section-copy">
            Experiências reais de quem confiou seu veículo à Ruby.
          </p>
        </div>
      </div>

      <div className="relative mt-7 max-w-full overflow-hidden before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:z-10 before:w-5 before:bg-gradient-to-r before:from-ink-graphite/90 before:to-transparent after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:z-10 after:w-5 after:bg-gradient-to-l after:from-ink-graphite/90 after:to-transparent sm:mt-8 sm:before:w-12 sm:after:w-12">
        <Marquee
          reverse
          duration={marqueeDuration}
          ariaLabel="Feedbacks de clientes da Ruby"
        >
          {feedbackImages.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={(event) => openImage(src, event.currentTarget)}
              className="relative aspect-[1289/2286] w-[calc(100vw-4.25rem)] max-w-[21rem] shrink-0 overflow-hidden rounded-[1.35rem] border border-white/10 bg-gradient-to-br from-white/[0.055] to-ink-card p-2 shadow-[0_18px_50px_rgba(0,0,0,0.36),0_0_0_1px_rgba(216,0,18,0.025)] transition-all hover:-translate-y-1 hover:border-ruby/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ruby-light sm:w-[20rem] md:w-[18rem] lg:w-[19rem]"
              aria-label={`Ampliar feedback de cliente da Ruby ${index + 1}`}
            >
              <Image
                src={src}
                alt={`Feedback de cliente da Ruby ${index + 1}`}
                fill
                loading="lazy"
                sizes="(max-width: 639px) calc(100vw - 68px), (max-width: 767px) 320px, (max-width: 1023px) 288px, 304px"
                className="object-contain p-2"
              />
            </button>
          ))}
        </Marquee>
      </div>

      {selectedImage ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-2 backdrop-blur-sm sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Feedback ampliado"
          onPointerDown={(event) => {
            if (event.target === event.currentTarget) setSelectedImage(null);
          }}
        >
          <div className="relative h-[calc(100dvh-1rem)] w-[calc(100vw-1rem)] max-w-full overflow-hidden rounded-2xl border border-white/15 bg-ink-black shadow-2xl sm:h-[min(92dvh,800px)] sm:w-[min(94vw,672px)]">
            <Image
              src={selectedImage}
              alt="Feedback de cliente da Ruby ampliado"
              fill
              sizes="(max-width: 768px) calc(100vw - 16px), 672px"
              className="object-contain p-2 sm:p-3"
              priority
            />
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/75 text-white backdrop-blur transition-colors hover:bg-ruby focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ruby-light"
              aria-label="Fechar feedback ampliado"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
