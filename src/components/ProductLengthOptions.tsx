"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { BuyButton } from "@/components/BuyButton";
import { ButtonLink } from "@/components/ui/Button";
import { formatPrice } from "@/lib/catalog";

export function ProductLengthOptions({
  slug,
  options,
  productName,
  basePrice,
  lengthPrices,
  optionsLabel = "Length",
}: {
  slug: string;
  options: string[];
  productName: string;
  basePrice: number;
  lengthPrices?: Record<string, number>;
  optionsLabel?: string;
}) {
  const [selected, setSelected] = useState(options[0]);

  const priceFor = (length: string) => lengthPrices?.[length] ?? basePrice;
  const selectedPrice = priceFor(selected);

  const contactHref = `/contact?product=${encodeURIComponent(productName)}&length=${encodeURIComponent(selected)}&price=${encodeURIComponent(formatPrice(selectedPrice))}`;

  return (
    <>
      <div className="mt-7 flex items-baseline justify-between gap-4">
        <div className="text-sm tracking-wide text-[color-mix(in_oklab,var(--fg),transparent_30%)]">
          Price
        </div>
        <div className="font-display text-2xl tracking-tight">
          {formatPrice(selectedPrice)}
        </div>
      </div>

      <div className="mt-7">
        <div className="text-sm tracking-wide text-[color-mix(in_oklab,var(--fg),transparent_30%)]">
          {optionsLabel}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {options.map((length) => (
            <button
              key={length}
              type="button"
              onClick={() => setSelected(length)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm tracking-wide transition",
                selected === length
                  ? "border-[--fg] bg-[--fg] text-[--bg]"
                  : "border-[color-mix(in_oklab,var(--fg),transparent_82%)] bg-[color-mix(in_oklab,var(--bg),white_4%)] text-[--fg] hover:bg-[color-mix(in_oklab,var(--bg),white_8%)]",
              )}
            >
              {length}
              {lengthPrices?.[length] != null && lengthPrices[length] !== basePrice
                ? ` · ${formatPrice(lengthPrices[length])}`
                : null}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-start">
        <BuyButton slug={slug} variant={selected} className="sm:flex-1" />
        <ButtonLink href={contactHref} variant="secondary" size="lg">
          Ask a question
        </ButtonLink>
      </div>
      <p className="mt-3 text-sm text-[--muted]">
        Secure checkout · made to order ·{" "}
        <Link href="/contact" className="underline hover:text-[--fg]">
          questions?
        </Link>
      </p>
    </>
  );
}
