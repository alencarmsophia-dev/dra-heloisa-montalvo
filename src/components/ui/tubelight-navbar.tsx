"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NavItem {
  name: string;
  url: string;
  icon: LucideIcon;
}

interface NavBarProps {
  items: NavItem[];
  className?: string;
}

export function NavBar({ items, className }: NavBarProps) {
  const [activeTab, setActiveTab] = useState(items[0]?.name ?? "");

  useEffect(() => {
    const sections = items
      .map((item) => {
        const id = item.url.replace(/^#/, "");
        const el = document.getElementById(id);
        return el ? { name: item.name, el } : null;
      })
      .filter((s): s is { name: string; el: HTMLElement } => s !== null);

    if (sections.length === 0) return;

    const handleScroll = () => {
      const scrollY = window.scrollY + 180;
      let current = sections[0].name;
      for (const sec of sections) {
        if (sec.el.offsetTop <= scrollY) {
          current = sec.name;
        }
      }
      setActiveTab(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [items]);

  return (
    <nav
      aria-label="Navegação principal"
      className={cn(
        "fixed top-[14px] left-1/2 -translate-x-1/2 z-[75]",
        className
      )}
    >
      <div className="flex items-center gap-1 rounded-full border border-[#D7B67C]/25 bg-[#2A1420]/75 p-1 backdrop-blur-xl shadow-[0_12px_32px_-12px_rgba(0,0,0,0.65)]">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.name;

          return (
            <a
              key={item.name}
              href={item.url}
              onClick={() => setActiveTab(item.name)}
              className={cn(
                "relative cursor-pointer rounded-full px-4 py-2 text-xs font-semibold tracking-[0.06em] transition-colors",
                "text-[#FBF7F3]/75 hover:text-[#FBF7F3]",
                isActive && "text-[#D7B67C]"
              )}
            >
              <span className="hidden lg:inline">{item.name}</span>
              <span className="lg:hidden">
                <Icon size={16} strokeWidth={2.2} />
              </span>
              {isActive && (
                <motion.div
                  layoutId="tubelight-lamp"
                  className="pointer-events-none absolute inset-0 -z-10 w-full rounded-full bg-[#D7B67C]/12"
                  initial={false}
                  transition={{
                    type: "spring",
                    stiffness: 320,
                    damping: 30,
                  }}
                >
                  <div className="absolute -top-[5px] left-1/2 h-[3px] w-8 -translate-x-1/2 rounded-t-full bg-[#D7B67C]">
                    <div className="absolute -top-2 -left-2 h-6 w-12 rounded-full bg-[#D7B67C]/35 blur-md" />
                    <div className="absolute -top-1 h-5 w-8 rounded-full bg-[#E8B9B4]/30 blur-md" />
                    <div className="absolute top-0 left-2 h-4 w-4 rounded-full bg-[#FBF7F3]/35 blur-sm" />
                  </div>
                </motion.div>
              )}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
