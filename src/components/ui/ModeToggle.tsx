"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { MODE_THEMES, MODE_STORAGE_KEY, THEME, type Mode } from "@/data/site";
import { clsx } from "@/lib/clsx";

/** Which mode a given `data-theme` value represents. */
function modeOf(theme: string | undefined): Mode {
  return theme === MODE_THEMES.light ? "light" : "dark";
}

export function ModeToggle({ className }: { className?: string }) {
  // Only the aurora pair has both halves. Under a theme with no counterpart
  // the switch would be a button that does nothing, so it is not rendered.
  const switchable: boolean =
    THEME === MODE_THEMES.dark || THEME === MODE_THEMES.light;

  // Starts null because the real answer lives on <html>, which the boot
  // script in layout.tsx may already have changed before React runs. The
  // icon does not wait for this - see the note below - but the label does.
  const [mode, setMode] = useState<Mode | null>(null);

  useEffect(() => {
    if (!switchable) return;
    setMode(modeOf(document.documentElement.dataset.theme));

    // Follow the system only while the visitor has not chosen for themselves.
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onSystem = (e: MediaQueryListEvent) => {
      if (localStorage.getItem(MODE_STORAGE_KEY)) return;
      const next: Mode = e.matches ? "light" : "dark";
      document.documentElement.dataset.theme = MODE_THEMES[next];
      setMode(next);
    };
    mq.addEventListener("change", onSystem);
    return () => mq.removeEventListener("change", onSystem);
  }, [switchable]);

  if (!switchable) return null;

  function toggle() {
    // Read the live attribute rather than state: the boot script and the
    // system listener both write to it, so it is the one source of truth.
    const next: Mode =
      modeOf(document.documentElement.dataset.theme) === "dark"
        ? "light"
        : "dark";
    document.documentElement.dataset.theme = MODE_THEMES[next];
    try {
      localStorage.setItem(MODE_STORAGE_KEY, next);
    } catch {
      // Private browsing can refuse storage; the switch still works for
      // this page, it just will not be remembered.
    }
    setMode(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={mode === "light"}
      aria-label={
        mode === null
          ? "Switch between dark and light mode"
          : mode === "dark"
            ? "Switch to light mode"
            : "Switch to dark mode"
      }
      title="Dark / light"
      className={clsx(
        "mode-toggle inline-flex h-10 w-10 items-center justify-center rounded-full border-3 border-ink bg-surface text-ink shadow-ink-sm transition-transform hover:-translate-y-[2px]",
        className,
      )}
    >
      {/*
        Both icons are rendered and CSS picks one from the <html> attribute.
        Choosing in JavaScript would show the server's icon until hydration
        and then flip it, which is exactly the flash the boot script exists
        to prevent.
      */}
      <Sun size={18} className="mode-toggle__sun" aria-hidden />
      <Moon size={18} className="mode-toggle__moon" aria-hidden />
    </button>
  );
}
