//src/components/layout/Navigation.tsx
//src/components/layout/Navigation.tsx
"use client";

import { useState, useEffect, useMemo, MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = { label: string; href: string };

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Subscribe", href: "/subscribe" }, // Changed from /contact to /subscribe
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const pathname = usePathname();

  // Gate anything that depends on client state behind mount
  useEffect(() => setIsMounted(true), []);

  // Close mobile menu on route change (after mount)
  useEffect(() => {
    if (!isMounted) return;
    setOpen(false);
  }, [pathname, isMounted]);

  const isActive = useMemo(
    () => (href: string) => {
      if (href === "/") return pathname === "/";
      return pathname?.startsWith(href);
    },
    [pathname]
  );

  const handleToggle = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setOpen((o) => !o);
  };

  const shouldRenderMobileMenu = isMounted && open;

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200/60 dark:border-white/10 bg-white/80 dark:bg-gray-900/80 backdrop-blur">
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8" aria-label="Main">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group" prefetch={false}>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-7 w-7 fill-gray-900 dark:fill-white group-hover:opacity-90"
              focusable="false"
            >
              <path d="M12 2l9 5v10l-9 5-9-5V7l9-5zm0 2.2L5 7.6v8.8l7 3.9 7-3.9V7.6L12 4.2z" />
              <path d="M8 12h8v2H8zM8 9h8v2H8z" className="opacity-70" />
            </svg>
            <span className="text-lg font-semibold tracking-tight text-gray-900 dark:text-white">
              Blog Overview
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map(({ label, href }) => {
              const active = isActive(href);
              const base = "text-sm font-medium transition-colors";
              const color =
                href === "/subscribe"
                  ? "rounded-md bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-3 py-2 hover:from-emerald-700 hover:to-teal-700 shadow-md hover:shadow-lg transition-all"
                  : active
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white";
              return (
                <Link
                  key={href}
                  href={href}
                  prefetch={false}
                  aria-current={active ? "page" : undefined}
                  className={`${base} ${color}`}
                >
                  {label}
                </Link>
              );
            })}
          </div>

          {/* Mobile toggle */}
          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={handleToggle}
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <svg
              className="h-6 w-6 text-gray-900 dark:text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
              focusable="false"
            >
              {open ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu – render after mount to avoid hydration issues */}
        {shouldRenderMobileMenu && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map(({ label, href }) => {
                const active = isActive(href);
                const isCTA = href === "/subscribe";
                const base = "px-2 py-2 rounded-md text-base font-medium transition-colors";
                const nonCTA = active
                  ? "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20"
                  : "text-gray-800 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800";
                const classes = isCTA
                  ? "mt-1 px-3 py-2 rounded-md bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700"
                  : nonCTA;

                return (
                  <Link
                    key={href}
                    href={href}
                    prefetch={false}
                    aria-current={active ? "page" : undefined}
                    className={`${base} ${classes}`}
                    onClick={() => setOpen(false)}
                  >
                    {label}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
