"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BriefcaseBusiness, Code2, Home, Map, Send, UserRound, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "Home", href: "#home", icon: Home },
  { label: "About", href: "#about", icon: UserRound },
  { label: "Skills", href: "#skills", icon: Code2 },
  { label: "Projects", href: "#projects", icon: BriefcaseBusiness },
  { label: "Journey", href: "#journey", icon: Map },
  { label: "Connect", href: "#contact", icon: Send },
];

export function BottomNavBar({ className }: { className?: string }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const sections = navItems.map(({ href }) => document.querySelector(href)).filter(Boolean) as Element[];
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveIndex(sections.indexOf(entry.target));
      }),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.a initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} href="#home" aria-label="Riyansh Dixit — home" className="fixed left-5 top-5 z-50 grid h-11 w-11 place-items-center rounded-xl border border-line bg-bg-card text-xl font-black tracking-[-0.14em] text-ink-primary shadow-sm transition-transform hover:scale-105">R<span className="sr-only">iyansh Dixit</span></motion.a>
      <motion.nav
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
        aria-label="Portfolio navigation"
        className={cn("fixed inset-x-0 bottom-4 z-50 mx-auto flex h-[58px] w-fit max-w-[calc(100vw-1.5rem)] items-center gap-1 overflow-x-auto rounded-full border border-line bg-bg-card/90 p-2 shadow-xl shadow-black/10 backdrop-blur-xl", className)}
      >
      {navItems.map((item, index) => {
        const Icon = item.icon;
        const active = activeIndex === index;
        return (
          <motion.button
            key={item.href}
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              setActiveIndex(index);
              document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className={cn("flex h-10 shrink-0 items-center rounded-full px-3 text-ink-muted transition-colors", active ? "gap-2 bg-accent text-accent-foreground" : "hover:bg-bg-elevated hover:text-ink-primary")}
            aria-label={item.label}
          >
            <Icon size={20} strokeWidth={2.1} />
            <motion.span
              initial={false}
              animate={{ width: active ? "auto" : 0, opacity: active ? 1 : 0, marginLeft: active ? 0 : -8 }}
              className="overflow-hidden whitespace-nowrap text-xs font-bold"
            >
              {item.label}
            </motion.span>
          </motion.button>
        );
      })}
      </motion.nav>
    </>
  );
}
