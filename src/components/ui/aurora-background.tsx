"use client";
import { cn } from "@/lib/utils";
import React, { ReactNode } from "react";

interface AuroraBackgroundProps extends React.HTMLProps<HTMLDivElement> {
  children: ReactNode;
  showRadialGradient?: boolean;
}

export const AuroraBackground = ({
  className,
  children,
  showRadialGradient = true,
  ...props
}: AuroraBackgroundProps) => {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center bg-[#1E1218] text-[#FBF7F3] overflow-hidden",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div
          className={cn(
            `[--dark-gradient:repeating-linear-gradient(100deg,#1E1218_0%,#1E1218_7%,transparent_10%,transparent_12%,#1E1218_16%)]
            [--aurora:repeating-linear-gradient(100deg,#5B2742_10%,#D7B67C_16%,#3A1A2B_22%,#E8B9B4_28%,#B98F55_34%)]
            [background-image:var(--dark-gradient),var(--aurora)]
            [background-size:300%,_200%]
            [background-position:50%_50%,50%_50%]
            filter blur-[18px]
            after:content-[""] after:absolute after:inset-0
            after:[background-image:var(--dark-gradient),var(--aurora)]
            after:[background-size:200%,_100%]
            after:animate-aurora after:mix-blend-soft-light
            pointer-events-none
            absolute -inset-[12px] opacity-55 will-change-transform`,
            showRadialGradient &&
              `[mask-image:radial-gradient(ellipse_at_80%_10%,black_18%,transparent_76%)]`
          )}
        />
      </div>
      {children}
    </div>
  );
};
