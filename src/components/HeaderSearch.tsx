"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { formatPrice, searchProducts } from "@/lib/catalog";

const inputClass =
  "h-11 w-full min-w-0 rounded-full border border-[color-mix(in_oklab,var(--fg),transparent_82%)] bg-[color-mix(in_oklab,var(--bg),white_6%)] py-0 pl-10 pr-4 text-sm tracking-wide text-[--fg] outline-none transition placeholder:text-[color-mix(in_oklab,var(--fg),transparent_45%)] focus:border-[color-mix(in_oklab,var(--fg),transparent_55%)] focus:bg-[color-mix(in_oklab,var(--bg),white_10%)]";

export function HeaderSearch({ className }: { className?: string }) {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const results = useMemo(() => searchProducts(query), [query]);
  const preview = results.slice(0, 5);
  const showDropdown = open && query.trim().length > 0;

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  function goToSearch(value: string) {
    const trimmed = value.trim();
    if (!trimmed) return;
    setOpen(false);
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <div ref={rootRef} className={cn("relative w-full max-w-[11rem] sm:max-w-xs", className)}>
      <form
        role="search"
        className="relative"
        onSubmit={(event) => {
          event.preventDefault();
          goToSearch(query);
        }}
      >
        <label htmlFor="header-search" className="sr-only">
          Search products
        </label>
        <span
          aria-hidden
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[color-mix(in_oklab,var(--fg),transparent_40%)]"
        >
          <SearchIcon />
        </span>
        <input
          id="header-search"
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Search"
          autoComplete="off"
          className={inputClass}
        />
      </form>

      {showDropdown ? (
        <div className="absolute right-0 top-[calc(100%+0.5rem)] z-50 w-[min(100vw-2rem,20rem)] overflow-hidden rounded-2xl border border-[color-mix(in_oklab,var(--fg),transparent_86%)] bg-[color-mix(in_oklab,var(--bg),black_4%)] shadow-[0_24px_64px_rgba(0,0,0,.18)] backdrop-blur-xl sm:w-80">
          {preview.length ? (
            <ul className="max-h-[min(60vh,20rem)] overflow-y-auto p-2">
              {preview.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/product/${product.slug}`}
                    onClick={() => {
                      setOpen(false);
                      setQuery("");
                    }}
                    className="flex items-center gap-3 rounded-xl px-2 py-2 transition hover:bg-[color-mix(in_oklab,var(--bg),white_8%)]"
                  >
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-[color-mix(in_oklab,var(--bg),white_6%)]">
                      <Image
                        src={product.images[0]?.src ?? "/images/products/gshock.png"}
                        alt=""
                        fill
                        className="object-contain p-1"
                        sizes="44px"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium leading-snug text-[--fg]">
                        {product.name}
                      </div>
                      <div className="text-xs text-[--muted]">
                        {formatPrice(product.price)}
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-3 text-sm text-[--muted]">No products found.</p>
          )}

          {results.length > preview.length || preview.length > 0 ? (
            <div className="border-t border-[color-mix(in_oklab,var(--fg),transparent_90%)] p-2">
              <button
                type="button"
                onClick={() => goToSearch(query)}
                className="w-full rounded-xl px-3 py-2 text-left text-sm tracking-wide text-[color-mix(in_oklab,var(--fg),transparent_18%)] transition hover:bg-[color-mix(in_oklab,var(--bg),white_8%)]"
              >
                {results.length
                  ? `View all ${results.length} result${results.length === 1 ? "" : "s"}`
                  : "View search page"}
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function SearchIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20L17 17" />
    </svg>
  );
}
