"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";

export interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setMounted(true);
    const root = document.documentElement;
    const isCurrentlyDark = root.classList.contains("dark");
    setIsDark(isCurrentlyDark);
    root.style.colorScheme = isCurrentlyDark ? "dark" : "light";

    const observer = new MutationObserver(() => {
      const darkActive = root.classList.contains("dark");
      setIsDark(darkActive);
      root.style.colorScheme = darkActive ? "dark" : "light";
    });

    observer.observe(root, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const willBeDark = !root.classList.contains("dark");

    if (willBeDark) {
      root.classList.add("dark");
      root.style.colorScheme = "dark";
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    } else {
      root.classList.remove("dark");
      root.style.colorScheme = "light";
      localStorage.setItem("theme", "light");
      setIsDark(false);
    }
  };

  const label = mounted
    ? isDark
      ? "Alternar para tema claro"
      : "Alternar para tema escuro"
    : "Alternar tema";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={twMerge(
        "inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-ink-secondary transition-colors hover:border-border-strong hover:bg-surface-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ground",
        className
      )}
    >
      {mounted ? (
        isDark ? (
          <Sun className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Moon className="h-4 w-4" aria-hidden="true" />
        )
      ) : (
        <span className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
