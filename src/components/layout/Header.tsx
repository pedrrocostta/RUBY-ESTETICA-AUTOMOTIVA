"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { navigation } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useScroll";
import { cn } from "@/lib/utils";

const sectionIds = navigation.map((link) => link.href.replace("#", ""));

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);
  const previousOverflowRef = useRef("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    previousOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => firstMenuLinkRef.current?.focus());

    return () => {
      document.body.style.overflow = previousOverflowRef.current;
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!menuOpen) return;

      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (e.key !== "Tab" || !headerRef.current) return;

      const focusable = Array.from(
        headerRef.current.querySelectorAll<HTMLElement>(
          'a[href]:not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const firstElement = focusable[0];
      const lastElement = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (
        menuOpen &&
        headerRef.current &&
        !headerRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [menuOpen]);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || menuOpen
          ? "border-b border-white/5 bg-ink-black/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="container-section flex h-[4.5rem] items-center justify-between gap-3 lg:h-[4.75rem]">
        <BrandLogo
          priority
          linkClassName="-ml-1"
          className="h-[3.65rem] w-[3.65rem] sm:h-[3.85rem] sm:w-[3.85rem]"
        />

        {/* Navegação desktop */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-1 lg:flex"
        >
          {navigation.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "rounded-lg px-2.5 py-2 text-[0.94rem] font-semibold transition-colors xl:px-3",
                  isActive
                    ? "text-mist-white"
                    : "text-mist-gray hover:text-mist-white",
                )}
              >
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5",
                    isActive && "text-ruby-light",
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span className="h-1 w-1 rounded-full bg-ruby-light" />
                  )}
                </span>
              </a>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <a
            href="#orcamento"
            className="btn-primary"
          >
            Agendar serviço
          </a>
        </div>

        {/* Botão menu mobile */}
        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-mist-white transition-colors hover:bg-white/10 lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Menu mobile */}
      <div
        id="menu-mobile"
        className={cn(
          "lg:hidden",
          menuOpen
            ? "block border-t border-white/10 bg-ink-black/95 shadow-2xl backdrop-blur-xl"
            : "hidden",
        )}
      >
        <nav
          aria-label="Navegação mobile"
          className="container-section flex max-h-[calc(100vh-4.5rem)] flex-col gap-1 overflow-y-auto py-4"
        >
          {navigation.map((link, index) => {
            const id = link.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <a
                ref={index === 0 ? firstMenuLinkRef : undefined}
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "flex items-center justify-between rounded-xl px-4 py-3.5 text-[1.03rem] font-semibold transition-colors",
                  isActive
                    ? "bg-white/5 text-mist-white"
                    : "text-mist-gray hover:bg-white/5 hover:text-mist-white",
                )}
                style={{ transitionDelay: `${index * 20}ms` }}
              >
                {link.label}
                {isActive && (
                  <span className="h-1.5 w-1.5 rounded-full bg-ruby-light" />
                )}
              </a>
            );
          })}
          <a
            href="#orcamento"
            onClick={handleNavClick}
            className="btn-primary mt-3 w-full"
          >
            Agendar serviço
          </a>
        </nav>
      </div>
    </header>
  );
}
