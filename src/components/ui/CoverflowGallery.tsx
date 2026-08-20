"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useIntersectionObserver";

export type CoverflowImage = {
  src: string;
  alt: string;
};

type CoverflowGalleryProps = {
  images: readonly CoverflowImage[];
  autoplayInterval?: number;
  transitionDuration?: number;
  className?: string;
};

export function CoverflowGallery({
  images,
  autoplayInterval = 3600,
  transitionDuration = 760,
  className,
}: CoverflowGalleryProps) {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileGeometry, setMobileGeometry] = useState(false);
  const [supportsHover, setSupportsHover] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const dragPointerId = useRef<number | null>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [interactionVersion, setInteractionVersion] = useState(0);
  const paused = hoverPaused || focusPaused || dragging;

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 639px)");
    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const syncMedia = () => {
      setMobileGeometry(mobileQuery.matches);
      setSupportsHover(hoverQuery.matches);
    };

    syncMedia();
    mobileQuery.addEventListener("change", syncMedia);
    hoverQuery.addEventListener("change", syncMedia);
    return () => {
      mobileQuery.removeEventListener("change", syncMedia);
      hoverQuery.removeEventListener("change", syncMedia);
    };
  }, []);

  const clearHoverTimer = useCallback(() => {
    if (!hoverTimer.current) return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = null;
  }, []);

  const resetAutoplay = () => {
    setInteractionVersion((version) => version + 1);
  };

  const selectImage = useCallback(
    (index: number, userInteraction = false) => {
      if (images.length === 0) return;
      if (userInteraction) clearHoverTimer();
      setActiveIndex((index + images.length) % images.length);
      if (userInteraction) resetAutoplay();
    },
    [clearHoverTimer, images.length],
  );

  const move = useCallback(
    (direction: -1 | 1) => {
      clearHoverTimer();
      setActiveIndex((current) => {
        if (images.length === 0) return 0;
        return (current + direction + images.length) % images.length;
      });
      resetAutoplay();
    },
    [clearHoverTimer, images.length],
  );

  useEffect(() => {
    if (reducedMotion || paused || images.length < 2) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % images.length);
    }, autoplayInterval);
    return () => window.clearTimeout(timer);
  }, [activeIndex, autoplayInterval, images.length, interactionVersion, paused, reducedMotion]);

  useEffect(() => {
    return clearHoverTimer;
  }, [clearHoverTimer]);

  const getOffset = (index: number) => {
    let offset = index - activeIndex;
    const half = images.length / 2;
    if (offset > half) offset -= images.length;
    if (offset < -half) offset += images.length;
    return offset;
  };

  const handleHover = (index: number) => {
    if (!supportsHover || index === activeIndex) return;
    clearHoverTimer();
    hoverTimer.current = setTimeout(() => selectImage(index, true), 200);
  };

  const handleDragStart = (clientX: number) => {
    dragStartX.current = clientX;
    setDragging(true);
  };

  const handleDragEnd = (clientX: number) => {
    if (dragStartX.current === null) {
      setDragging(false);
      return;
    }
    const distance = clientX - dragStartX.current;
    dragStartX.current = null;
    setDragging(false);
    if (Math.abs(distance) >= 40) move(distance > 0 ? -1 : 1);
  };

  const releasePointer = (element: HTMLDivElement, pointerId: number) => {
    if (element.hasPointerCapture(pointerId)) element.releasePointerCapture(pointerId);
  };

  return (
    <div
      className={cn("relative mx-auto w-full max-w-[760px] touch-pan-y", className)}
      onMouseEnter={() => {
        if (supportsHover) setHoverPaused(true);
      }}
      onMouseLeave={() => {
        setHoverPaused(false);
        clearHoverTimer();
      }}
      onFocusCapture={() => setFocusPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocusPaused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          move(-1);
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          move(1);
        }
      }}
      onPointerDown={(event) => {
        if (event.pointerType === "mouse") return;
        handleDragStart(event.clientX);
        dragPointerId.current = event.pointerId;
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerUp={(event) => {
        if (dragPointerId.current !== event.pointerId) return;
        handleDragEnd(event.clientX);
        releasePointer(event.currentTarget, event.pointerId);
        dragPointerId.current = null;
      }}
      onPointerCancel={(event) => {
        dragStartX.current = null;
        setDragging(false);
        releasePointer(event.currentTarget, event.pointerId);
        dragPointerId.current = null;
      }}
      role="region"
      aria-roledescription="carrossel"
      aria-label="Galeria de fotografias reais da Ruby Estética Automotiva"
      tabIndex={0}
    >
      <div className="absolute inset-x-[15%] top-[18%] h-[58%] rounded-full bg-ruby/10 blur-3xl" aria-hidden="true" />

      <div className="relative h-[18.5rem] overflow-hidden [perspective:1300px] min-[360px]:h-[19.5rem] sm:h-[32rem] lg:h-[35rem]">
        {images.map((image, index) => {
          const offset = getOffset(index);
          const isActive = offset === 0;
          const distance = Math.abs(offset);
          const isVisible = distance <= 2;
          const translateX = offset * (mobileGeometry ? 36 : 46);
          const rotateY = offset * (mobileGeometry ? -11 : -22);
          const scale = isActive
            ? 1
            : distance === 1
              ? mobileGeometry
                ? 0.86
                : 0.81
              : mobileGeometry
                ? 0.72
                : 0.64;
          const opacity = isVisible ? (isActive ? 1 : distance === 1 ? 0.78 : 0.42) : 0;

          return (
            <button
              key={image.src}
              type="button"
              onMouseEnter={() => handleHover(index)}
              onMouseLeave={() => {
                clearHoverTimer();
              }}
              onClick={() => selectImage(index, true)}
              className={cn(
                "absolute left-1/2 top-1/2 aspect-[4/5] w-[clamp(10.5rem,52vw,13rem)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[1.35rem] border bg-ink-card shadow-[0_24px_65px_rgba(0,0,0,0.5)] outline-none transition-[transform,opacity,filter,border-color] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-2 focus-visible:ring-ruby-light focus-visible:ring-offset-4 focus-visible:ring-offset-ink-black sm:w-[17.5rem] lg:w-[19rem]",
                isActive ? "border-ruby/45 shadow-[0_30px_80px_rgba(0,0,0,0.62)]" : "border-white/10",
                !isVisible && "pointer-events-none",
              )}
              style={{
                opacity,
                transform: `translate(-50%, -50%) translateX(${translateX}%) rotateY(${rotateY}deg) scale(${scale})`,
                zIndex: 30 - distance,
                transitionDuration: reducedMotion ? "1ms" : `${transitionDuration}ms`,
              }}
              aria-label={`Exibir fotografia ${index + 1} de ${images.length}`}
              aria-current={isActive ? "true" : undefined}
              tabIndex={isVisible ? 0 : -1}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={index === 0}
                loading={index === 0 ? "eager" : "lazy"}
                sizes="(max-width: 639px) 52vw, (max-width: 1023px) 280px, 304px"
                className="object-cover object-center"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/[0.035]" aria-hidden="true" />
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => move(-1)}
        className="absolute left-1 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white shadow-lg backdrop-blur transition-colors hover:border-ruby/45 hover:bg-ruby/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ruby-light sm:left-3"
        aria-label="Fotografia anterior"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => move(1)}
        className="absolute right-1 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white shadow-lg backdrop-blur transition-colors hover:border-ruby/45 hover:bg-ruby/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ruby-light sm:right-3"
        aria-label="Próxima fotografia"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>

      <div className="absolute inset-x-0 bottom-0 z-40 flex items-center justify-center gap-2" aria-label="Selecionar fotografia">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => selectImage(index, true)}
            className="group flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ruby-light"
            aria-label={`Ir para fotografia ${index + 1}`}
            aria-current={index === activeIndex ? "true" : undefined}
          >
            <span
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                index === activeIndex ? "w-7 bg-ruby-light" : "w-2 bg-white/35 group-hover:bg-white/60",
              )}
              aria-hidden="true"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
