"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

export function ProductGallery({
  images,
  className,
  priority,
}: {
  images: { src: string; alt: string }[];
  className?: string;
  priority?: boolean;
}) {
  const safe = useMemo(() => images.filter(Boolean), [images]);
  const [active, setActive] = useState(0);
  const img = safe[Math.min(active, safe.length - 1)];

  return (
    <div
      className={cn(
        "grid gap-4 lg:grid-cols-[92px_1fr] lg:items-start",
        className,
      )}
    >
      <div className="order-2 flex gap-3 overflow-auto lg:order-1 lg:flex-col lg:overflow-visible">
        {safe.map((t, idx) => (
          <button
            key={t.src}
            type="button"
            onClick={() => setActive(idx)}
            className={cn(
              "relative shrink-0 overflow-hidden rounded-2xl border transition",
              idx === active
                ? "border-[color-mix(in_oklab,var(--accent),transparent_35%)]"
                : "border-[color-mix(in_oklab,var(--fg),transparent_86%)] opacity-80 hover:opacity-100",
            )}
            aria-label={`View image ${idx + 1}`}
          >
            <div className="relative h-20 w-28 lg:h-20 lg:w-20">
              <Image
                src={t.src}
                alt={t.alt}
                fill
                className="object-cover"
                sizes="96px"
              />
            </div>
          </button>
        ))}
      </div>

      <div className="order-1 lg:order-2">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-[color-mix(in_oklab,var(--fg),transparent_88%)] bg-[--card] shadow-[0_12px_40px_rgba(0,0,0,.08)]">
          <div className="relative aspect-square bg-[#f0f0ee]">
            <AnimatePresence mode="wait">
              <motion.div
                key={img.src}
                initial={{ opacity: 0, scale: 1.02, filter: "blur(8px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.995, filter: "blur(8px)" }}
                transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  priority={priority}
                  className="object-contain p-8"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

