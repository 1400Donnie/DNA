"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { MOISSANITE_NAV_LINKS } from "@/lib/catalog";

const links = [
  { href: "/collections", label: "Current inventory" },
  { href: "/collections/silver", label: "925 Silver" },
  { href: "/collections/14k-gold", label: "14K Gold" },
  { href: "/collections/watches", label: "New & Used Luxury Watches" },
  { href: "/collections/more", label: "Custom G-Shocks" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const [moissaniteOpen, setMoissaniteOpen] = useState(false);

  const close = () => {
    setOpen(false);
    setMoissaniteOpen(false);
  };

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "inline-flex h-11 items-center justify-center rounded-full border border-[color-mix(in_oklab,var(--fg),transparent_82%)] px-4 text-sm tracking-wide",
          "bg-[color-mix(in_oklab,var(--bg),white_6%)] hover:bg-[color-mix(in_oklab,var(--bg),white_10%)]",
        )}
        aria-expanded={open}
        aria-label="Open navigation"
      >
        Menu
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
            className="absolute left-4 right-4 top-[72px] z-50 overflow-hidden rounded-3xl border border-[color-mix(in_oklab,var(--fg),transparent_86%)] bg-[color-mix(in_oklab,var(--bg),black_10%)] shadow-[0_40px_120px_rgba(0,0,0,.55)] backdrop-blur-xl"
          >
            <div className="p-3">
              {links.slice(0, 2).map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={close}
                  className="block rounded-2xl px-4 py-3 text-sm tracking-wide text-[color-mix(in_oklab,var(--fg),transparent_10%)] hover:bg-[color-mix(in_oklab,var(--bg),white_8%)]"
                >
                  {l.label}
                </Link>
              ))}

              <button
                type="button"
                onClick={() => setMoissaniteOpen((v) => !v)}
                className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm tracking-wide text-[color-mix(in_oklab,var(--fg),transparent_10%)] hover:bg-[color-mix(in_oklab,var(--bg),white_8%)]"
                aria-expanded={moissaniteOpen}
              >
                Moissanite
                <span
                  aria-hidden
                  className={cn(
                    "text-[10px] transition-transform duration-200",
                    moissaniteOpen && "rotate-180",
                  )}
                >
                  ▾
                </span>
              </button>

              {moissaniteOpen ? (
                <div className="mb-1 flex flex-col pl-3">
                  <Link
                    href="/collections/moissanite"
                    onClick={close}
                    className="block rounded-2xl px-4 py-2.5 text-sm tracking-wide text-[color-mix(in_oklab,var(--fg),transparent_22%)] hover:bg-[color-mix(in_oklab,var(--bg),white_8%)]"
                  >
                    All Moissanite
                  </Link>
                  {MOISSANITE_NAV_LINKS.map((item) => (
                    <Link
                      key={item.group}
                      href={`/collections/moissanite?group=${item.group}`}
                      onClick={close}
                      className="block rounded-2xl px-4 py-2.5 text-sm tracking-wide text-[color-mix(in_oklab,var(--fg),transparent_22%)] hover:bg-[color-mix(in_oklab,var(--bg),white_8%)]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              ) : null}

              {links.slice(2).map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={close}
                  className="block rounded-2xl px-4 py-3 text-sm tracking-wide text-[color-mix(in_oklab,var(--fg),transparent_10%)] hover:bg-[color-mix(in_oklab,var(--bg),white_8%)]"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
