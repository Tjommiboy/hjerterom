"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { isChristmasSeason } from "@/lib/season";
import { Julekrans } from "./Julekrans";
import { Julelandsby } from "./Julelandsby";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  { href: "/", label: "Nytt" },
  { href: "/varer", label: "Varer" },
  { href: "/om-oss", label: "Om oss" },
  { href: "/frivillig", label: "Frivillig" },
  { href: "/samarbeidspartnere", label: "Samarbeid" },
  { href: "/kontakt", label: "Kontakt" },
];

/** Hjerterom logo. Two masked layers so the colours follow the light/dark theme. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`logo ${className}`}>
      <span className="logo-tekst" />
      <span className="logo-symbol" />
    </span>
  );
}

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  // Decided after load so the server-rendered HTML always matches the first render
  const [xmas, setXmas] = useState(false);
  useEffect(() => setXmas(isChristmasSeason()), []);

  // Close the mobile menu when the page changes or Escape is pressed
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = (mobile: boolean) =>
    NAV.map((n) => {
      const active = n.href === "/" ? path === "/" : path.startsWith(n.href);
      return (
        <Link
          key={n.href}
          href={n.href}
          aria-current={active ? "page" : undefined}
          className={`font-bold ${mobile ? "rounded-xl px-4 py-3 text-lg" : "rounded-full px-3 py-1.5 text-[0.95rem]"} ${
            active
              ? "bg-heart-soft text-ink"
              : "text-muted hover:bg-paper hover:text-ink"
          }`}
        >
          {n.label}
        </Link>
      );
    });

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-surface">
      <div className="relative z-[1] mx-auto flex max-w-6xl items-center gap-x-6 px-4 py-3">
        <Link
          href="/"
          className="flex items-center"
          aria-label="Hjerterom, forside"
        >
          <span className="relative inline-block">
            <Logo className="h-14 sm:h-[72px]" />
            {xmas && (
              <Julekrans className="pointer-events-none absolute top-[44%] left-[74%] w-[36%] rotate-[14deg] drop-shadow-sm" />
            )}
          </span>
        </Link>
        {/* Christmas village: only in the free space between the logo and the menu, so it never sits under text */}
        <div
          aria-hidden="true"
          className="relative mx-8 hidden flex-1 self-stretch sm:block"
        >
          {xmas && (
            <Julelandsby className="pointer-events-none absolute inset-x-0 top-0 -bottom-3 h-[calc(100%+0.75rem)] w-full" />
          )}
        </div>
        <nav aria-label="Hovedmeny" className="ml-auto hidden gap-1 sm:flex">
          {links(false)}
        </nav>
        <div className="ml-auto flex items-center gap-1 sm:ml-0">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobilmeny"
            aria-label={open ? "Lukk meny" : "Åpne meny"}
            className="grid size-10 place-items-center rounded-full text-ink hover:bg-paper sm:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobilmeny"
          aria-label="Hovedmeny"
          className="border-t border-line bg-surface px-4 py-3 sm:hidden"
        >
          <div className="flex flex-col gap-1">{links(true)}</div>
        </nav>
      )}
    </header>
  );
}
