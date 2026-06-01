import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { formatPrice, getCategoryTitle, type Product } from "@/lib/catalog";

const sizeStyles = {
  lg: {
    card: "rounded-[2rem] shadow-[0_16px_48px_rgba(0,0,0,.1)]",
    image: "p-8 sm:p-10",
    imageSizes: "(max-width: 768px) 100vw, 560px",
    body: "mt-6 space-y-2.5",
    name: "text-xl sm:text-2xl",
    tagline: "text-sm sm:text-base",
    price: "text-base",
  },
  default: {
    card: "rounded-3xl shadow-[0_12px_40px_rgba(0,0,0,.08)]",
    image: "p-6",
    imageSizes: "(max-width: 768px) 100vw, 448px",
    body: "mt-5 space-y-2",
    name: "text-lg",
    tagline: "text-sm",
    price: "text-sm",
  },
  sm: {
    card: "rounded-2xl shadow-[0_8px_28px_rgba(0,0,0,.06)]",
    image: "p-4",
    imageSizes: "(max-width: 768px) 50vw, 280px",
    body: "mt-3 space-y-1.5",
    name: "text-sm sm:text-base",
    tagline: "text-xs",
    price: "text-xs sm:text-sm",
  },
} as const;

export function ProductCard({
  product,
  priority,
  size = "default",
  className,
}: {
  product: Product;
  priority?: boolean;
  size?: keyof typeof sizeStyles;
  className?: string;
}) {
  const img = product.images[0];
  const s = sizeStyles[size];

  return (
    <Link
      href={`/product/${product.slug}`}
      className={cn("group block", className)}
    >
      <div
        className={cn(
          "relative overflow-hidden border border-[color-mix(in_oklab,var(--fg),transparent_88%)] bg-[--card] transition-transform duration-500 hover:-translate-y-1",
          s.card,
        )}
      >
        <div className="relative aspect-square overflow-hidden bg-[#f0f0ee]">
          <Image
            src={img.src}
            alt={img.alt}
            fill
            priority={priority}
            className={cn(
              "object-contain transition duration-700 group-hover:scale-[1.02]",
              s.image,
            )}
            sizes={s.imageSizes}
          />
        </div>
      </div>

      <div className={s.body}>
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="bg-[color-mix(in_oklab,var(--bg),white_10%)]">
            {getCategoryTitle(product.category)}
          </Badge>
          {(product.badges ?? []).map((b) => (
            <Badge
              key={b}
              className="border-[color-mix(in_oklab,var(--accent),transparent_55%)] text-[color-mix(in_oklab,var(--accent),white_20%)]"
            >
              {b}
            </Badge>
          ))}
        </div>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className={cn("font-display tracking-wide text-[--fg]", s.name)}>
              {product.name}
            </div>
            <div
              className={cn(
                "text-[color-mix(in_oklab,var(--fg),transparent_30%)]",
                s.tagline,
              )}
            >
              {product.tagline}
            </div>
          </div>
          <div
            className={cn(
              "shrink-0 tracking-wide text-[color-mix(in_oklab,var(--fg),transparent_18%)]",
              s.price,
            )}
          >
            {formatPrice(product.price)}
          </div>
        </div>
      </div>
    </Link>
  );
}

