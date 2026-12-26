"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface LiquidButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "champagne" | "glass";
  size?: "sm" | "md" | "lg";
  href?: string;
  target?: string;
  rel?: string;
}

export function LiquidButton({
  className,
  variant = "champagne",
  size = "lg",
  children,
  href,
  target,
  rel,
  ...props
}: LiquidButtonProps) {
  const filterId = React.useId().replace(/:/g, "");

  const sizeClass =
    size === "sm"
      ? "h-10 px-5 text-xs"
      : size === "md"
      ? "h-11 px-6 text-sm"
      : "h-12 px-7 text-sm sm:h-[52px] sm:px-8";

  const surfaceClass =
    variant === "champagne"
      ? "text-[#1E1218] font-bold bg-gradient-to-r from-[#E4C994] via-[#D7B67C] to-[#C29B5F] shadow-[0_12px_34px_-10px_rgba(215,182,124,0.52)]"
      : "text-[#FBF7F3] font-semibold bg-[#2E1823]/65 border border-[#D7B67C]/45 shadow-[0_12px_28px_-12px_rgba(0,0,0,0.65)]";

  const inner = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 rounded-full shadow-[inset_2px_2px_4px_rgba(255,255,255,0.34),inset_-2px_-2px_5px_rgba(30,18,24,0.28)] transition-all duration-300"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-full"
        style={{ backdropFilter: `url("#liquid-${filterId}") blur(6px)` }}
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2.5">
        {children}
      </span>
      <svg className="hidden" aria-hidden="true">
        <defs>
          <filter
            id={`liquid-${filterId}`}
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.045 0.045"
              numOctaves="1"
              seed="2"
              result="turbulence"
            />
            <feGaussianBlur in="turbulence" stdDeviation="1.8" result="blurredNoise" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="blurredNoise"
              scale="38"
              xChannelSelector="R"
              yChannelSelector="B"
              result="displaced"
            />
          </filter>
        </defs>
      </svg>
    </>
  );

  const shared = cn(
    "relative inline-flex items-center justify-center rounded-full tracking-wide transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] cursor-pointer select-none overflow-hidden",
    sizeClass,
    surfaceClass,
    className
  );

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={shared}>
        {inner}
      </a>
    );
  }

  return (
    <button type="button" className={shared} {...props}>
      {inner}
    </button>
  );
}
