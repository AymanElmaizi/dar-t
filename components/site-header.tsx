"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  locale: Locale;
};

export function SiteHeader({ locale }: SiteHeaderProps) {
  const dict = getDictionary(locale);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const nav = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/collections`, label: dict.nav.collections },
    { href: `/${locale}/custom-order`, label: dict.nav.order },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/contact`, label: dict.nav.contact }
  ];

  const toggleTheme = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("dar-tarz-theme", next ? "dark" : "light");
    setDark(next);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-[color:var(--line)] bg-[color:var(--background)]/82 backdrop-blur-xl transition-shadow duration-300",
        scrolled && "shadow-[0_10px_34px_rgba(33,27,23,0.08)]"
      )}
    >
      <div className="container-soft flex h-16 items-center justify-between gap-3">
        <Link
          href={`/${locale}`}
          className="font-serif-display text-[1.72rem] leading-none text-[color:var(--text)]"
          aria-label="Dar Tarz home"
        >
          Dar Tarz
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "moroccan-corners-sm px-4 py-2 text-sm text-[color:var(--muted)] transition hover:bg-[color:var(--surface-muted)] hover:text-[color:var(--text)]",
                (pathname === item.href || (item.href !== `/${locale}` && pathname.startsWith(item.href))) &&
                  "bg-[color:var(--surface-muted)] text-[color:var(--text)]"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <Link
            href={`/${locale}/collections`}
            className="tap-target moroccan-corners-sm hidden place-items-center border border-[color:var(--line)] text-[color:var(--muted)] transition hover:border-[color:var(--gold)] hover:text-[color:var(--gold)] sm:grid"
            aria-label={dict.nav.collections}
            title={dict.nav.collections}
          >
            <Search size={17} />
          </Link>
          <LanguageSwitcher locale={locale} pathname={pathname} />
          <button
            type="button"
            onClick={toggleTheme}
            className="tap-target moroccan-corners-sm grid place-items-center border border-[color:var(--line)] text-[color:var(--muted)] transition hover:border-[color:var(--gold)] hover:text-[color:var(--gold)]"
            aria-label={dark ? "Use light mode" : "Use dark mode"}
            title={dark ? "Light mode" : "Dark mode"}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="tap-target moroccan-corners-sm grid place-items-center border border-[color:var(--line)] text-[color:var(--text)] md:hidden"
            aria-label="Open menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[color:var(--line)] bg-[color:var(--background)] md:hidden"
          >
            <nav className="container-soft grid gap-1 py-3" aria-label="Mobile navigation">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="moroccan-corners-sm px-4 py-3 text-[color:var(--text)] transition hover:bg-[color:var(--surface-muted)]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function LanguageSwitcher({ locale, pathname }: { locale: Locale; pathname: string }) {
  const other = locale === "fr" ? "ar" : "fr";
  const href = pathname.replace(`/${locale}`, `/${other}`) || `/${other}`;

  return (
    <Link
      href={href}
      className="tap-target moroccan-corners-sm grid place-items-center border border-[color:var(--line)] px-3 text-xs font-medium text-[color:var(--muted)] transition hover:border-[color:var(--gold)] hover:text-[color:var(--gold)]"
      aria-label={other === "ar" ? "Passer en arabe" : "Passer en francais"}
    >
      {other.toUpperCase()}
    </Link>
  );
}
