"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

const subscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );

  const current = mounted && resolvedTheme === "light" ? "light" : "dark";
  const next = current === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      className="cursor-pointer text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
    >
      {current === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    </button>
  );
}
