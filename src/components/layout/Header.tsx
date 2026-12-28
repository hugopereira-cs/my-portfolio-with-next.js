"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getProfile } from "@/lib/data";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS = [
  { index: "01", href: "/", label: "Home" },
  { index: "02", href: "/projects", label: "Projetos" },
  { index: "03", href: "/about", label: "Sobre" },
  { index: "04", href: "/contact", label: "Contato" },
] as const;

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname() ?? "/";
  const { name } = getProfile();
  const initials = getInitials(name);

  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const isMobileMenuOpen = openOnPath === pathname;

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenOnPath(null);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setOpenOnPath((current) => (current === pathname ? null : pathname));
  };

  const closeMobileMenu = () => {
    setOpenOnPath(null);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-ground/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1040px] items-center justify-between gap-4 px-5 sm:px-6">
        {/* Assinatura editorial */}
        <Link
          href="/"
          onClick={closeMobileMenu}
          className="group inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ground"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-surface-invert font-mono text-xs font-semibold tracking-tight text-ink-invert transition-opacity group-hover:opacity-90"
          >
            {initials}
          </span>
          <span className="font-display text-base font-semibold tracking-tight text-ink">
            {name}
          </span>
        </Link>

        {/* Navegação desktop + controles */}
        <div className="flex items-center gap-2 md:gap-4">
          <nav aria-label="Navegação principal" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {NAV_ITEMS.map(({ index, href, label }) => {
                const isActive = isRouteActive(pathname, href);

                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ground ${
                        isActive
                          ? "font-medium text-ink"
                          : "text-ink-secondary hover:bg-surface-subtle hover:text-ink"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`font-mono text-[11px] ${
                          isActive ? "font-medium text-accent" : "text-ink-muted"
                        }`}
                      >
                        {index}
                      </span>
                      <span>{label}</span>
                      {isActive ? (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-accent"
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <ThemeToggle />

          <button
            ref={menuButtonRef}
            type="button"
            onClick={toggleMobileMenu}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={isMobileMenuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-ink-secondary transition-colors hover:border-border-strong hover:bg-surface-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ground md:hidden"
          >
            {isMobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Drawer / painel editorial mobile */}
      {isMobileMenuOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Navegação móvel"
          className="border-t border-border bg-ground md:hidden"
        >
          <ul className="mx-auto flex w-full max-w-[1040px] flex-col gap-1 px-5 py-4 sm:px-6">
            {NAV_ITEMS.map(({ index, href, label }) => {
              const isActive = isRouteActive(pathname, href);

              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={closeMobileMenu}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between rounded-lg border px-3.5 py-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ground ${
                      isActive
                        ? "border-accent-border bg-accent-soft text-ink"
                        : "border-transparent text-ink-secondary hover:border-border hover:bg-surface hover:text-ink"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`font-mono text-xs ${
                          isActive ? "font-medium text-accent" : "text-ink-muted"
                        }`}
                      >
                        {index}
                      </span>
                      <span className="font-display text-lg font-medium leading-none">{label}</span>
                    </span>
                    {isActive ? (
                      <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
