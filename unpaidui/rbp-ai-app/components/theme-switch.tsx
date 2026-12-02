"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useIntroDone } from "@/lib/intro";

export function ThemeSwitch() {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const introDone = useIntroDone();
  const { setTheme, resolvedTheme } = useTheme();

  if (!introDone) return null;

  if (!mounted) {
    return (
      <div className="fixed right-6 bottom-6 z-50">
        <button
          className="bg-foreground/10 h-10 w-10 cursor-not-allowed rounded-full opacity-30"
          aria-label="Toggle theme"
          disabled
          type="button"
        />
      </div>
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <div className="fixed right-6 bottom-6 z-50">
      <button
        onClick={() => setTheme(isDark ? "light" : "dark")}
        className="focus-ring bg-muted text-foreground flex h-10 w-10 cursor-pointer items-center justify-center rounded-full opacity-30 shadow-lg transition-opacity duration-300 hover:opacity-100 hover:shadow-xl focus-visible:opacity-100"
        aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
        aria-pressed={isDark}
        type="button"
      >
        {isDark ? (
          <Sun className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Moon className="h-5 w-5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
