"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { cn } from "@/lib/utils";

function subscribeScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function getScrolledSnapshot() {
  return window.scrollY > 8;
}

function getServerScrolledSnapshot() {
  return false;
}

interface SiteHeaderProps {
  children: ReactNode;
  className?: string;
  maxWidthClass?: string;
  layout?: "split" | "centered";
}

export function SiteHeader({
  children,
  className,
  maxWidthClass = "max-w-6xl",
  layout = "centered",
}: SiteHeaderProps) {
  const isScrolled = useSyncExternalStore(
    subscribeScroll,
    getScrolledSnapshot,
    getServerScrolledSnapshot
  );

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-card transition-colors duration-200 ease-out",
        isScrolled ? "border-border" : "border-border/70",
        className
      )}
    >
      <div
        className={cn(
          "mx-auto w-full px-4 sm:px-6",
          layout === "centered"
            ? "flex h-16 items-center justify-between gap-4 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:gap-6"
            : "flex min-h-16 flex-wrap items-center justify-between gap-x-4 gap-y-2 py-2 sm:flex-nowrap sm:py-0",
          maxWidthClass
        )}
      >
        {children}
      </div>
    </header>
  );
}
