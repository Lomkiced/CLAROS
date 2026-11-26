"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NavLinkItem {
  href: string;
  label: string;
}

interface AnimatedNavProps {
  links: readonly NavLinkItem[];
  ariaLabel?: string;
}

function isLinkActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AnimatedNav({
  links,
  ariaLabel = "Primary",
}: AnimatedNavProps) {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement | null>(null);
  const indicatorRef = useRef<HTMLSpanElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const activeHref =
    links.find((link) => isLinkActive(pathname, link.href))?.href ?? null;

  useLayoutEffect(() => {
    let active = true;

    const syncIndicator = () => {
      if (!active) {
        return;
      }
      const indicator = indicatorRef.current;
      const nav = navRef.current;
      if (!indicator || !nav) {
        return;
      }

      const activeEl = activeHref ? itemRefs.current[activeHref] : null;
      if (!activeEl) {
        indicator.style.opacity = "0";
        return;
      }

      const navRect = nav.getBoundingClientRect();
      const itemRect = activeEl.getBoundingClientRect();
      const offsetX = itemRect.left - navRect.left;

      indicator.style.opacity = "1";
      indicator.style.width = `${itemRect.width}px`;
      indicator.style.transform = `translate3d(${offsetX}px, 0, 0)`;
    };

    syncIndicator();
    if (typeof document !== "undefined" && document.fonts?.ready) {
      void document.fonts.ready.then(syncIndicator);
    }
    window.addEventListener("resize", syncIndicator);
    return () => {
      active = false;
      window.removeEventListener("resize", syncIndicator);
    };
  }, [activeHref, links]);

  return (
    <nav
      ref={navRef}
      aria-label={ariaLabel}
      className="relative hidden h-16 items-center justify-center gap-8 text-sm sm:flex"
    >
      {links.map((link) => {
        const active = link.href === activeHref;
        return (
          <Link
            key={link.href}
            ref={(el) => {
              itemRefs.current[link.href] = el;
            }}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative inline-flex h-16 shrink-0 items-center whitespace-nowrap px-1.5 font-medium transition-colors duration-150 ease-out",
              active
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-border after:transition-transform after:duration-150 after:ease-out hover:after:scale-x-100"
            )}
          >
            {link.label}
          </Link>
        );
      })}

      <span
        ref={indicatorRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none absolute bottom-0 left-0 h-[2px] bg-primary transition-[transform,width,opacity] duration-200 ease-out"
      />
    </nav>
  );
}

export function MobileNavMenu({ links }: { links: readonly NavLinkItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="sm:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors duration-150 hover:bg-secondary"
      >
        {open ? (
          <X className="size-4" aria-hidden="true" />
        ) : (
          <Menu className="size-4" aria-hidden="true" />
        )}
      </button>

      {open ? (
        <div
          id={panelId}
          className="fixed inset-x-0 top-16 z-40 border-b border-border bg-background px-4 py-3 animate-in fade-in-0 slide-in-from-top-1 duration-150"
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col divide-y divide-border"
          >
            {links.map((link) => {
              const active = isLinkActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between py-3 text-sm font-medium transition-colors",
                    active
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span>{link.label}</span>
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="h-[2px] w-4 bg-primary"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}
    </div>
  );
}
