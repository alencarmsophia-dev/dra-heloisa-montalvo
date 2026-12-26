"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Instagram, MapPin, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function MagneticPill({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const pillRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = pillRef.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
      gsap.to(el, { x: dx, y: dy, duration: 0.35, ease: "power2.out" });
    };
    const onLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.55, ease: "elastic.out(1, 0.45)" });
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <a
      ref={pillRef}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "footer-glass-pill inline-flex items-center gap-2.5 rounded-full px-5 py-3 text-xs sm:text-sm font-semibold text-[#FBF7F3]",
        className
      )}
    >
      {children}
      <ArrowUpRight className="h-4 w-4 text-[#D7B67C]" />
    </a>
  );
}

export function MotionFooter({
  whatsappUrl,
  instagramUrl,
  mapsUrl,
}: {
  whatsappUrl: string;
  instagramUrl: string;
  mapsUrl: string;
}) {
  const footerRef = useRef<HTMLElement>(null);
  const giantTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (giantTextRef.current && footerRef.current) {
        gsap.fromTo(
          giantTextRef.current,
          { yPercent: 22, opacity: 0.35 },
          {
            yPercent: -6,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top bottom",
              end: "bottom bottom",
              scrub: true,
            },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const marqueePhrase =
    "FACETAS EM RESINA • ODONTOLOGIA ESTÉTICA • CIRURGIA ORAL MENOR • ENDODONTIA • IMPERATRIZ – MA • ";

  return (
    <footer
      ref={footerRef}
      id="rodape"
      className="relative overflow-hidden bg-[#150C11] text-[#FBF7F3] border-t border-[#D7B67C]/20"
    >
      {/* Breathing Plum-Champagne Aurora */}
      <div
        aria-hidden="true"
        className="animate-footer-breathe pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[780px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(215,182,124,0.16) 0%, rgba(91,39,66,0.34) 45%, transparent 72%)",
        }}
      />

      {/* Editorial Marquee */}
      <div className="relative z-10 overflow-hidden border-b border-[#D7B67C]/15 py-3.5">
        <div className="animate-footer-scroll-marquee flex w-max whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D7B67C]/75">
          <span>{marqueePhrase}</span>
          <span>{marqueePhrase}</span>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 mx-auto max-w-6xl px-5 pt-16 pb-10 sm:px-8 lg:pt-20">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <div className="mb-5 flex items-center gap-3.5">
              <img
                src="/assets/logo-heloisa-v2.png"
                alt="Dra. Heloísa Montalvo"
                className="h-14 w-14 object-contain drop-shadow-[0_4px_14px_rgba(215,182,124,0.35)]"
              />
              <div>
                <p className="font-serif text-2xl sm:text-3xl text-[#FBF7F3]">
                  Dra. Heloísa Montalvo
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D7B67C]">
                  Cirurgiã-Dentista · Imperatriz – MA
                </p>
              </div>
            </div>

            <h2 className="font-serif text-4xl leading-[1.05] text-[#FBF7F3] sm:text-5xl">
              Pronta para revelar a melhor versão do seu{" "}
              <span className="italic text-[#D7B67C]">sorriso</span>?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#D8C7C0]/80">
              Av. Dorgival Pinheiro de Sousa, 920 — Centro, Imperatriz – MA, Brasil.
              Atendimento com hora marcada e avaliação individualizada.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <MagneticPill href={whatsappUrl}>
              <MessageCircle className="h-4 w-4 text-[#25D366]" />
              <span>(99) 98473-1371</span>
            </MagneticPill>
            <MagneticPill href={instagramUrl}>
              <Instagram className="h-4 w-4 text-[#D7B67C]" />
              <span>@draheloisamontalvo</span>
            </MagneticPill>
            <MagneticPill href={mapsUrl}>
              <MapPin className="h-4 w-4 text-[#E8B9B4]" />
              <span>Como Chegar</span>
            </MagneticPill>
          </div>
        </div>

        {/* Giant Parallax Background Wordmark */}
        <div
          ref={giantTextRef}
          aria-hidden="true"
          className="pointer-events-none select-none mt-10 text-center font-serif text-[16vw] leading-[0.82] tracking-tight text-transparent"
          style={{
            WebkitTextStroke: "1px rgba(215, 182, 124, 0.18)",
            backgroundImage:
              "linear-gradient(180deg, rgba(215, 182, 124, 0.22) 0%, rgba(215, 182, 124, 0.02) 85%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          MONTALVO
        </div>

        {/* Bottom Legal / CFO Bar */}
        <div className="mt-8 flex flex-col gap-3 border-t border-[#D7B67C]/15 pt-6 text-xs text-[#D8C7C0]/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Dra. Heloísa Montalvo · Todos os direitos reservados.</p>
          <p>
            Imagens ilustrativas de casos clínicos. Os resultados variam conforme avaliação individual (CFO).
          </p>
        </div>
      </div>
    </footer>
  );
}
