"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { MOISSANITE_NAV_LINKS } from "@/lib/catalog";

const links = [
  { href: "/collections/more", label: "Custom G-Shocks" },
  { href: "/collections/silver", label: "925 Silver" },
  { href: "/collections/14k-gold", label: "14K Gold" },
] as const;

const linkClass =
  "shrink-0 px-4 py-2 text-[13px] tracking-wide whitespace-nowrap transition-colors sm:px-6 sm:text-sm";

export function CategoryNav() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [moissaniteOpen, setMoissaniteOpen] = useState(false);
  const activeGroup = searchParams.get("group");
  const moissaniteActive =
    pathname === "/collections/moissanite" ||
    pathname.startsWith("/collections/moissanite/");

  return (
    <div className="border-t border-[color-mix(in_oklab,var(--fg),transparent_92%)] bg-white">
      <Container className="relative">
        <nav
          aria-label="Shop categories"
          className="flex h-11 items-center justify-center gap-1 overflow-visible sm:h-12 sm:gap-0"
        >
          {links.slice(0, 2).map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMoissaniteOpen(false)}
                className={cn(
                  linkClass,
                  active
                    ? "font-medium text-[--fg]"
                    : "text-[color-mix(in_oklab,var(--fg),transparent_35%)] hover:text-[--fg]",
                )}
              >
                {link.label}
              </Link>
            );
          })}

          <div className="relative shrink-0">
            <button
              type="button"
              className={cn(
                linkClass,
                "inline-flex items-center gap-1.5",
                moissaniteActive
                  ? "font-medium text-[--fg]"
                  : "text-[color-mix(in_oklab,var(--fg),transparent_35%)] hover:text-[--fg]",
              )}
              aria-haspopup="menu"
              aria-expanded={moissaniteOpen}
              onClick={() => setMoissaniteOpen((open) => !open)}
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
          </div>

          {links.slice(2).map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMoissaniteOpen(false)}
                className={cn(
                  linkClass,
                  active
                    ? "font-medium text-[--fg]"
                    : "text-[color-mix(in_oklab,var(--fg),transparent_35%)] hover:text-[--fg]",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-200 ease-out",
            moissaniteOpen
              ? "grid-rows-[1fr] opacity-100"
              : "pointer-events-none grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="overflow-hidden">
            <div
              role="menu"
              className="flex flex-col border-t border-[color-mix(in_oklab,var(--fg),transparent_92%)] py-2"
            >
              <Link
                href="/collections/moissanite"
                role="menuitem"
                className={cn(
                  "px-4 py-2.5 text-sm tracking-wide transition-colors hover:bg-[color-mix(in_oklab,var(--bg),white_6%)] sm:px-6",
                  moissaniteActive && !activeGroup
                    ? "font-medium text-[--fg]"
                    : "text-[color-mix(in_oklab,var(--fg),transparent_22%)]",
                )}
              >
                All Moissanite
              </Link>
              {MOISSANITE_NAV_LINKS.map((item) => {
                const href = `/collections/moissanite?group=${item.group}`;
                const active =
                  moissaniteActive && activeGroup === item.group;

                return (
                  <Link
                    key={item.group}
                    href={href}
                    role="menuitem"
                    className={cn(
                      "px-4 py-2.5 text-sm tracking-wide whitespace-normal transition-colors hover:bg-[color-mix(in_oklab,var(--bg),white_6%)] sm:px-6",
                      active
                        ? "font-medium text-[--fg]"
                        : "text-[color-mix(in_oklab,var(--fg),transparent_22%)]",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
