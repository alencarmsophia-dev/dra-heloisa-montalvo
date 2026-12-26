"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

export interface ExpandableTabItem {
  title: string;
  icon: LucideIcon;
  type?: never;
}

export interface ExpandableTabSeparator {
  type: "separator";
  title?: never;
  icon?: never;
}

export type TabEntry = ExpandableTabItem | ExpandableTabSeparator;

interface ExpandableTabsProps {
  tabs: TabEntry[];
  activeIndex: number;
  className?: string;
  onChange: (index: number) => void;
}

const buttonVariants = {
  initial: { gap: 0, paddingLeft: "0.75rem", paddingRight: "0.75rem" },
  animate: (isSelected: boolean) => ({
    gap: isSelected ? "0.5rem" : 0,
    paddingLeft: isSelected ? "1.1rem" : "0.75rem",
    paddingRight: isSelected ? "1.1rem" : "0.75rem",
  }),
};

const spanVariants = {
  initial: { width: 0, opacity: 0 },
  animate: { width: "auto", opacity: 1 },
  exit: { width: 0, opacity: 0 },
};

const springTransition = { delay: 0.04, type: "spring" as const, bounce: 0, duration: 0.52 };

export function ExpandableTabs({
  tabs,
  activeIndex,
  className,
  onChange,
}: ExpandableTabsProps) {
  return (
    <div
      className={cn(
        "inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-[#B98F55]/30 bg-[#FBF7F3] p-1.5 shadow-[0_10px_30px_-14px_rgba(30,18,24,0.16)]",
        className
      )}
    >
      {tabs.map((tab, index) => {
        if (tab.type === "separator") {
          return (
            <div
              key={`sep-${index}`}
              className="mx-1 h-6 w-[1px] bg-[#B98F55]/25 hidden sm:block"
              aria-hidden="true"
            />
          );
        }
        const Icon = tab.icon;
        const isSelected = activeIndex === index;
        return (
          <motion.button
            type="button"
            key={tab.title}
            variants={buttonVariants}
            initial={false}
            animate="animate"
            custom={isSelected}
            onClick={() => onChange(index)}
            transition={springTransition}
            className={cn(
              "relative flex items-center rounded-xl py-2.5 text-xs sm:text-sm font-semibold transition-colors duration-200 whitespace-nowrap",
              isSelected
                ? "bg-[#1E1218] text-[#D7B67C] shadow-md"
                : "text-[#5C434E] hover:bg-[#F2E7E1] hover:text-[#1E1218]"
            )}
          >
            <Icon size={18} className="shrink-0" />
            <AnimatePresence initial={false}>
              {isSelected && (
                <motion.span
                  variants={spanVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={springTransition}
                  className="overflow-hidden whitespace-nowrap"
                >
                  {tab.title}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        );
      })}
    </div>
  );
}
