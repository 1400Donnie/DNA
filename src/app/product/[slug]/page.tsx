import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/motion/Reveal";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductLengthOptions } from "@/components/ProductLengthOptions";
import { ProductCard } from "@/components/ProductCard";
import { BuyButton } from "@/components/BuyButton";
import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import {
  CATEGORIES,
  PRODUCTS,
  formatPrice,
  getFulfillmentType,
  type ProductCategory,
} from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return {};
  return {
    title: `${product.name} — DNA Jewelry`,
    description: product.tagline,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  const cat = CATEGORIES.find((c) => c.key === (product.category as ProductCategory));
  const related = PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.category === product.category,
  ).slice(0, 3);

  const contactHref = `/contact?product=${encodeURIComponent(product.name)}&price=${encodeURIComponent(formatPrice(product.price))}`;
  const fulfillment = getFulfillmentType(product.category);

  return (
    <div>
      <Container className="pt-10 sm:pt-14">
        <Reveal>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <Link
              href="/collections"
              className="text-[color-mix(in_oklab,var(--fg),transparent_35%)] hover:text-[--fg]"
            >
              Current inventory
            </Link>
            <span className="text-[color-mix(in_oklab,var(--fg),transparent_55%)]">
              /
            </span>
            <Link
              href={`/collections/${product.category}`}
              className="text-[color-mix(in_oklab,var(--fg),transparent_35%)] hover:text-[--fg]"
            >
              {cat?.title ?? "Category"}
            </Link>
            <span className="text-[color-mix(in_oklab,var(--fg),transparent_55%)]">
              /
            </span>
            <span className="text-[color-mix(in_oklab,var(--fg),transparent_18%)]">
              {product.name}
            </span>
          </div>
        </Reveal>
      </Container>

      <Container className="mt-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-7">
            <ProductGallery images={product.images} priority />
          </Reveal>

          <div className="lg:col-span-5">
            <Reveal>
              <div className="flex flex-wrap items-center gap-2">
                <Badge>{(cat?.title ?? product.category).toUpperCase()}</Badge>
                {(product.badges ?? []).map((b) => (
                  <Badge
                    key={b}
                    className="border-[color-mix(in_oklab,var(--accent),transparent_55%)] text-[color-mix(in_oklab,var(--accent),white_20%)]"
                  >
                    {b}
                  </Badge>
                ))}
              </div>
              <h1 className="mt-5 font-display text-4xl tracking-tight sm:text-5xl">
                {product.name}
              </h1>
              <p className="mt-4 text-base leading-7 text-[--muted] sm:text-lg sm:leading-8">
                {product.description}
              </p>
              {product.category === "more" ? (
                <p className="mt-5 rounded-2xl border border-[color-mix(in_oklab,var(--fg),transparent_88%)] bg-neutral-200 px-5 py-4 text-sm leading-7 text-[color-mix(in_oklab,var(--fg),transparent_12%)] sm:text-base sm:leading-8">
                  Each watch is handmade to order. Please allow{" "}
                  <span className="font-medium text-[--fg]">7–14 days</span> for us
                  to complete your piece due to high demand.
                </p>
              ) : null}
              {fulfillment === "dropship" ? (
                <p className="mt-5 text-sm leading-6 text-[--muted]">
                  Made to order and shipped to you. We fulfill through our
                  partners—your package won&apos;t include wholesale branding.
                </p>
              ) : null}
              {product.lengthOptions?.length ? (
                <ProductLengthOptions
                  slug={product.slug}
                  options={product.lengthOptions}
                  productName={product.name}
                  basePrice={product.price}
                  lengthPrices={product.lengthPrices}
                  optionsLabel={product.optionsLabel}
                />
              ) : (
                <>
                  <div className="mt-7 flex items-baseline justify-between gap-4">
                    <div className="text-sm tracking-wide text-[color-mix(in_oklab,var(--fg),transparent_30%)]">
                      Price
                    </div>
                    <div className="font-display text-2xl tracking-tight">
                      {formatPrice(product.price)}
                    </div>
                  </div>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-start">
                    <BuyButton slug={product.slug} className="sm:flex-1" />
                    <ButtonLink href={contactHref} variant="secondary" size="lg">
                      Ask a question
                    </ButtonLink>
                  </div>
                  <p className="mt-3 text-sm text-[--muted]">
                    Secure card checkout via Stripe.
                  </p>
                </>
              )}
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.05}>
          <div className="mt-10 rounded-3xl border border-[color-mix(in_oklab,var(--fg),transparent_88%)] bg-[color-mix(in_oklab,var(--bg),white_4%)] p-6">
            <div className="text-xs tracking-[0.24em] uppercase text-[color-mix(in_oklab,var(--fg),transparent_45%)]">
              Details
            </div>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-[color-mix(in_oklab,var(--fg),transparent_18%)]">
              {product.details.map((d) => (
                <li key={d} className="flex gap-3">
                  <span className="mt-2 h-1 w-1 rounded-full bg-[var(--accent)] opacity-70" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 h-[1px] w-full bg-[color-mix(in_oklab,var(--fg),transparent_90%)]" />
            <div className="mt-6 text-xs tracking-[0.24em] uppercase text-[color-mix(in_oklab,var(--fg),transparent_45%)]">
              Materials
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.materials.map((m) => (
                <Badge key={m} className="text-[color-mix(in_oklab,var(--fg),transparent_18%)]">
                  {m}
                </Badge>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>

      {related.length ? (
        <Container className="mt-16">
          <Reveal>
            <div className="flex items-end justify-between gap-6">
              <div>
                <div className="text-xs tracking-[0.24em] uppercase text-[color-mix(in_oklab,var(--fg),transparent_45%)]">
                  Related
                </div>
                <h2 className="mt-2 font-display text-3xl tracking-tight sm:text-4xl">
                  More in {cat?.title ?? "this category"}
                </h2>
              </div>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {related.map((p, idx) => (
              <Reveal key={p.slug} delay={0.04 * idx}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </Container>
      ) : null}

      <Container className="mt-10">
        <Reveal delay={0.1}>
          <div className="mt-6 rounded-3xl border border-[color-mix(in_oklab,var(--fg),transparent_88%)] bg-[color-mix(in_oklab,var(--bg),white_4%)] p-6">
            <div className="text-xs tracking-[0.24em] uppercase text-[color-mix(in_oklab,var(--fg),transparent_45%)]">
              Care & delivery
            </div>
            <div className="mt-4 space-y-3 text-sm leading-6 text-[--muted]">
              <p>
                Pieces are presented in gift-ready packaging. For custom
                engraving or sizing, we’ll confirm specs before fulfillment.
              </p>
              <p>
                For silver: store dry, avoid harsh chemicals, and use a soft
                cloth for polishing. For watches: keep away from magnets and
                extreme temperature swings.
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </div>
  );
}

