import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

/**
 * Read the effective theme already applied by the pre-hydration script in
 * __root.tsx head. Falls back to stored preference, then system preference,
 * then "light".
 */
function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "light";
  // The blocking head script adds .dark to <html> before hydration, so trust it.
  if (document.documentElement.classList.contains("dark")) return "dark";
  const stored = localStorage.getItem("theme");
  if (stored === "light" || stored === "dark") return stored;
  if (window.matchMedia?.("(prefers-color-scheme: dark)").matches) return "dark";
  return "light";
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const initial = getInitialTheme();
    setTheme(initial);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme, mounted]);

  const isDark = theme === "dark";
  const toggle = () => {
    const next: Theme = isDark ? "light" : "dark";
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };
    if (!prefersReduced && typeof doc.startViewTransition === "function") {
      doc.startViewTransition(() => {
        setTheme(next);
      });
    } else {
      setTheme(next);
    }
  };


  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggle}
      className="relative inline-flex h-9 w-16 items-center rounded-full border border-border bg-secondary/60 backdrop-blur transition-colors duration-300 hover:border-foreground/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <span
        aria-hidden
        className={`absolute top-1/2 -translate-y-1/2 h-7 w-7 rounded-full bg-background shadow-md border border-border transition-all duration-300 ease-out flex items-center justify-center ${
          isDark ? "left-[calc(100%-2rem)] bg-foreground text-background" : "left-1 text-foreground"
        }`}
      >
        {isDark ? (
          <Moon className="h-3.5 w-3.5" strokeWidth={2} />
        ) : (
          <Sun className="h-3.5 w-3.5" strokeWidth={2} />
        )}
      </span>
      <Sun
        aria-hidden
        className={`absolute left-2 h-3.5 w-3.5 transition-opacity duration-300 ${
          isDark ? "opacity-40 text-muted-foreground" : "opacity-0"
        }`}
      />
      <Moon
        aria-hidden
        className={`absolute right-2 h-3.5 w-3.5 transition-opacity duration-300 ${
          isDark ? "opacity-0" : "opacity-40 text-muted-foreground"
        }`}
      />
    </button>
  );
}
