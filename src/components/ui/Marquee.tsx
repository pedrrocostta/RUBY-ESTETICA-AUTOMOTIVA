"use client";

import { Children, useEffect, useRef, useState } from "react";
import type { FocusEvent, PointerEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useIntersectionObserver";

interface MarqueeProps {
  children: ReactNode;
  className?: string;
  duration?: number;
  reverse?: boolean;
  ariaLabel?: string;
}

export function Marquee({
  children,
  className,
  duration = 60,
  reverse = false,
  ariaLabel = "Conteúdo em carrossel",
}: MarqueeProps) {
  const reducedMotion = useReducedMotion();
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const mobileItemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const pointerStartXRef = useRef<number | null>(null);
  const draggedRef = useRef(false);
  const resumeTimeoutRef = useRef<number | null>(null);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [isMobilePaused, setIsMobilePaused] = useState(false);
  const childrenArray = Children.toArray(children);

  const clearResumeTimeout = () => {
    if (resumeTimeoutRef.current === null) return;
    window.clearTimeout(resumeTimeoutRef.current);
    resumeTimeoutRef.current = null;
  };

  const pauseMobile = () => {
    clearResumeTimeout();
    setIsMobilePaused(true);
  };

  const scheduleMobileResume = () => {
    clearResumeTimeout();
    resumeTimeoutRef.current = window.setTimeout(() => {
      setIsMobilePaused(false);
      resumeTimeoutRef.current = null;
    }, 2400);
  };

  const syncMobileIndex = () => {
    const track = mobileTrackRef.current;
    if (!track) return;

    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    mobileItemRefs.current.forEach((item, index) => {
      if (!item) return;
      const distance = Math.abs(item.offsetLeft - track.scrollLeft);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setMobileIndex((currentIndex) => currentIndex === closestIndex ? currentIndex : closestIndex);
  };

  useEffect(() => {
    if (reducedMotion || isMobilePaused || childrenArray.length < 2) return;

    const intervalId = window.setInterval(() => {
      const nextIndex = (mobileIndex + 1) % childrenArray.length;
      const track = mobileTrackRef.current;
      const nextItem = mobileItemRefs.current[nextIndex];
      if (!track || !nextItem) return;

      track.scrollTo({
        left: nextItem.offsetLeft,
        behavior: "smooth",
      });
      setMobileIndex(nextIndex);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [childrenArray.length, isMobilePaused, mobileIndex, reducedMotion]);

  useEffect(() => {
    return () => {
      if (resumeTimeoutRef.current !== null) {
        window.clearTimeout(resumeTimeoutRef.current);
      }
    };
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") return;
    pointerStartXRef.current = event.clientX;
    draggedRef.current = false;
    pauseMobile();
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null) return;
    if (Math.abs(event.clientX - pointerStartXRef.current) > 8) {
      draggedRef.current = true;
    }
  };

  const finishPointerInteraction = () => {
    pointerStartXRef.current = null;
    scheduleMobileResume();
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (event.currentTarget.contains(event.relatedTarget)) return;
    scheduleMobileResume();
  };

  return (
    <>
      <div
        ref={mobileTrackRef}
        className="no-scrollbar flex max-w-full snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-4 py-3 touch-pan-x sm:px-6 md:hidden"
        role="region"
        aria-label={ariaLabel}
        aria-roledescription="carrossel"
        onScroll={syncMobileIndex}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointerInteraction}
        onPointerCancel={finishPointerInteraction}
        onPointerLeave={(event) => {
          if (event.pointerType !== "mouse" && pointerStartXRef.current !== null) {
            finishPointerInteraction();
          }
        }}
        onFocusCapture={pauseMobile}
        onBlurCapture={handleBlur}
        onClickCapture={(event) => {
          if (!draggedRef.current) return;
          event.preventDefault();
          event.stopPropagation();
          draggedRef.current = false;
        }}
      >
        {childrenArray.map((child, index) => (
          <div
            ref={(element) => {
              mobileItemRefs.current[index] = element;
            }}
            key={index}
            className="shrink-0 snap-start"
            aria-label={`Item ${index + 1} de ${childrenArray.length}`}
          >
            {child}
          </div>
        ))}
      </div>

      <div className="group/marquee hidden overflow-hidden md:block">
        <div
          className={cn(
            "flex w-max min-w-full gap-5 py-3 motion-reduce:animate-none group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused]",
            reverse ? "animate-marquee-right" : "animate-marquee",
            className,
          )}
          style={{ animationDuration: `${duration}s` }}
          role="region"
          aria-label={ariaLabel}
        >
          {[0, 1].map((copyIndex) => (
            <div
              key={copyIndex}
              className="flex shrink-0 gap-5"
              aria-hidden={copyIndex === 1 ? "true" : undefined}
            >
              {childrenArray}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
