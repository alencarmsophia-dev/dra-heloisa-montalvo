"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { Calendar, Instagram, MapPin, MessageCircle } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(CustomEase);
}

interface KineticNavItem {
  label: string;
  sub: string;
  href: string;
  shape: number;
}

const MENU_ITEMS: KineticNavItem[] = [
  { label: "Início", sub: "Conceito & delicadeza", href: "#inicio", shape: 1 },
  { label: "Sobre a Dra.", sub: "Formação & filosofia", href: "#sobre", shape: 2 },
  { label: "Facetas em Resina", sub: "Antes & depois clínico", href: "#facetas", shape: 3 },
  { label: "Procedimentos", sub: "4 áreas de atuação", href: "#procedimentos", shape: 4 },
  { label: "Agendar Consulta", sub: "Triagem direta no WhatsApp", href: "#agendar", shape: 5 },
  { label: "Onde Estamos", sub: "Centro de Imperatriz – MA", href: "#contato", shape: 1 },
];

export function SterlingKineticNav({
  whatsappUrl,
  instagramUrl,
  onSelectHref,
}: {
  whatsappUrl: string;
  instagramUrl: string;
  onSelectHref?: (href: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeShape, setActiveShape] = useState<number>(0);

  useEffect(() => {
    if (!containerRef.current) return;
    try {
      if (!gsap.parseEase("main")) {
        CustomEase.create("main", "0.65, 0.01, 0.05, 0.99");
      }
    } catch {
      // Fallback to power3.out
    }

    const ctx = gsap.context(() => {
      const navWrap = containerRef.current!.querySelector(".sk-overlay-wrap") as HTMLElement | null;
      const overlay = containerRef.current!.querySelector(".sk-backdrop");
      const bgPanels = containerRef.current!.querySelectorAll(".sk-layer");
      const menuLinks = containerRef.current!.querySelectorAll(".sk-link-item");
      const fadeTargets = containerRef.current!.querySelectorAll("[data-sk-fade]");
      const btnTexts = containerRef.current!.querySelectorAll(".sk-btn-text p");
      const btnIcon = containerRef.current!.querySelector(".sk-btn-icon");

      const ease = gsap.parseEase("main") ? "main" : "power3.out";
      const tl = gsap.timeline({ defaults: { ease, duration: 0.62 } });

      if (isMenuOpen) {
        if (navWrap) navWrap.style.pointerEvents = "auto";
        tl.set(navWrap, { display: "block" })
          .to(btnTexts, { yPercent: -100, stagger: 0.05, duration: 0.35 }, 0)
          .to(btnIcon, { rotate: 135, duration: 0.42 }, 0)
          .fromTo(overlay, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.45 }, 0)
          .fromTo(bgPanels, { xPercent: 102 }, { xPercent: 0, stagger: 0.09, duration: 0.56 }, 0.04)
          .fromTo(
            menuLinks,
            { yPercent: 90, opacity: 0, rotate: 2 },
            { yPercent: 0, opacity: 1, rotate: 0, stagger: 0.055, duration: 0.52 },
            0.26
          )
          .fromTo(
            fadeTargets,
            { autoAlpha: 0, y: 18 },
            { autoAlpha: 1, y: 0, stagger: 0.05, duration: 0.42 },
            0.38
          );
      } else {
        tl.to(btnTexts, { yPercent: 0, duration: 0.3 }, 0)
          .to(btnIcon, { rotate: 0, duration: 0.35 }, 0)
          .to(overlay, { autoAlpha: 0, duration: 0.32 }, 0)
          .to(bgPanels, { xPercent: 104, stagger: 0.05, duration: 0.4 }, 0)
          .set(navWrap, { display: "none" });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [isMenuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMenuOpen) setIsMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  const handleLinkClick = (href: string) => {
    setIsMenuOpen(false);
    onSelectHref?.(href);
  };

  return (
    <div ref={containerRef}>
      {/* Fixed Header with original left logo + kinetic GSAP Menu <-> Fechar trigger */}
      <header className="fixed top-0 left-0 right-0 z-[70] border-b border-[#D7B67C]/15 bg-[#1E1218]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[76px] lg:px-10">
          <a
            href="#inicio"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center gap-2.5 sm:gap-3 min-w-0"
          >
            <img
              src="/assets/logo-heloisa-v2.png"
              alt="Emblema Dra. Heloísa Montalvo"
              className="h-11 w-11 shrink-0 object-contain drop-shadow-[0_2px_10px_rgba(215,182,124,0.35)] sm:h-12 sm:w-12"
            />
            <div className="flex flex-col justify-center leading-none min-w-0">
              <span className="font-serif text-[1.22rem] sm:text-[1.42rem] text-[#FBF7F3] tracking-tight truncate">
                Dra. Heloísa Montalvo
              </span>
              <span className="mt-1 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D7B67C]">
                Cirurgiã-Dentista
              </span>
            </div>
          </a>

          <div className="flex items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E4C994] to-[#C29B5F] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#1E1218] shadow-[0_8px_24px_-8px_rgba(215,182,124,0.5)] transition hover:brightness-105"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Agendar</span>
            </a>

            {/* Kinetic Menu <-> Fechar Button (ZERO ugly circle/bubble around X) */}
            <button
              type="button"
              onClick={() => setIsMenuOpen((v) => !v)}
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
              className="inline-flex items-center gap-2 bg-transparent px-1 py-2 text-[#D7B67C] transition hover:opacity-85 cursor-pointer"
            >
              <span className="sk-btn-text relative block h-4 overflow-hidden text-[11px] font-semibold uppercase tracking-[0.18em]">
                <p className="leading-4 text-[#FBF7F3]">Menu</p>
                <p className="leading-4 text-[#D7B67C]">Fechar</p>
              </span>
              <span className="sk-btn-icon inline-flex h-5 w-5 items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M7.25 0H8.75V16H7.25V0Z" fill="currentColor" />
                  <path d="M0 7.25H16V8.75H0V7.25Z" fill="currentColor" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* #20 Sterling Gate Fullscreen Kinetic Menu Overlay */}
      <div className="sk-overlay-wrap fixed inset-0 z-[65] hidden">
        <div
          className="sk-backdrop absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={() => setIsMenuOpen(false)}
        />

        <div className="relative ml-auto h-full w-full max-w-[540px] overflow-hidden">
          {/* 3 Staggered Kinetic Layers (Gold -> Wine -> Deep Plum) */}
          <div className="sk-layer absolute inset-0 bg-[#D7B67C]" />
          <div className="sk-layer absolute inset-0 bg-[#3A1A2B]" />
          <div className="sk-layer relative flex h-full flex-col justify-between overflow-y-auto bg-[#1E1218] px-6 pt-24 pb-8 sm:px-10 sm:pt-28">
            {/* Ambient geometric shapes responding to hover */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-25" aria-hidden="true">
              <svg
                className="absolute right-[-40px] top-24 h-72 w-72 text-[#D7B67C] transition-all duration-500"
                style={{
                  transform: `scale(${activeShape ? 1.08 : 0.92}) rotate(${activeShape * 24}deg)`,
                  opacity: activeShape ? 0.5 : 0.18,
                }}
                viewBox="0 0 300 300"
                fill="none"
              >
                <circle cx="150" cy="150" r="110" stroke="currentColor" strokeWidth="1" strokeDasharray="6 8" />
                <circle cx="150" cy="150" r="72" stroke="#E8B9B4" strokeWidth="1" />
                <path d="M40 150 Q150 60 260 150 Q150 240 40 150 Z" stroke="currentColor" strokeWidth="1" />
              </svg>
            </div>

            <nav aria-label="Menu cinético principal" className="relative z-10 space-y-1.5">
              <p
                data-sk-fade
                className="mb-4 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D7B67C]"
              >
                Navegação · Odontologia Estética
              </p>
              {MENU_ITEMS.map((item, idx) => (
                <div key={item.href} className="overflow-hidden">
                  <a
                    href={item.href}
                    onClick={() => handleLinkClick(item.href)}
                    onMouseEnter={() => setActiveShape(item.shape)}
                    onMouseLeave={() => setActiveShape(0)}
                    className="sk-link-item group flex items-baseline justify-between border-b border-[#D7B67C]/12 py-3.5 transition-colors hover:border-[#D7B67C]/45"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="text-[11px] font-mono text-[#D7B67C]/65">
                        0{idx + 1}
                      </span>
                      <span className="font-serif text-3xl sm:text-4xl text-[#FBF7F3] transition-transform duration-300 group-hover:translate-x-2 group-hover:text-[#D7B67C]">
                        {item.label}
                      </span>
                    </div>
                    <span className="hidden sm:inline text-xs text-[#D8C7C0]/70">
                      {item.sub}
                    </span>
                  </a>
                </div>
              ))}
            </nav>

            <div data-sk-fade className="relative z-10 mt-8 space-y-4 border-t border-[#D7B67C]/20 pt-6">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#E4C994] to-[#C29B5F] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#1E1218] shadow-lg"
              >
                <Calendar className="h-4 w-4" />
                <span>Agendar Avaliação no WhatsApp</span>
              </a>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#D8C7C0]/80">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#D7B67C]" />
                  Av. Dorgival Pinheiro de Sousa, 920 · Centro
                </span>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#D7B67C] hover:underline"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  @draheloisamontalvo
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
