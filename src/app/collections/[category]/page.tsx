import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/motion/Reveal";
import { ProductCard } from "@/components/ProductCard";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import {
  CATEGORIES,
  PRODUCTS,
  getMoissaniteNavLabel,
  getProductsByMoissaniteGroup,
  isMoissaniteNavGroup,
  type ProductCategory,
} from "@/lib/catalog";

type Props = {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ group?: string }>;
};

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.key }));
}

export async function generateMetadata({ params, searchParams }: Props) {
  const { category } = await params;
  const { group } = await searchParams;
  const c = CATEGORIES.find((x) => x.key === (category as ProductCategory));
  if (!c) return {};

  if (category === "moissanite" && group && isMoissaniteNavGroup(group)) {
    return {
      title: `${getMoissaniteNavLabel(group)} — DNA Jewelry`,
      description: c.subtitle,
    };
  }

  return {
    title: `${c.title} — DNA Jewelry`,
    description: c.subtitle,
  };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { category } = await params;
  const { group } = await searchParams;
  const key = category as ProductCategory;
  const c = CATEGORIES.find((x) => x.key === key);
  if (!c) notFound();

  const moissaniteGroup =
    key === "moissanite" && group && isMoissaniteNavGroup(group)
      ? group
      : null;

  const items = moissaniteGroup
    ? getProductsByMoissaniteGroup(moissaniteGroup)
    : PRODUCTS.filter((p) => p.category === key);

  const heading = moissaniteGroup
    ? getMoissaniteNavLabel(moissaniteGroup)
    : c.subtitle;

  return (
    <div>
      <Container className="pt-12 sm:pt-16">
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
              href={`/collections/${key}`}
              className="text-[color-mix(in_oklab,var(--fg),transparent_35%)] hover:text-[--fg]"
            >
              {c.title}
            </Link>
            {moissaniteGroup ? (
              <>
                <span className="text-[color-mix(in_oklab,var(--fg),transparent_55%)]">
                  /
                </span>
                <span className="text-[color-mix(in_oklab,var(--fg),transparent_18%)]">
                  {getMoissaniteNavLabel(moissaniteGroup)}
                </span>
              </>
            ) : null}
          </div>
          <Badge className="mt-6 mb-5">{c.title}</Badge>
          <h1 className="font-display text-4xl tracking-tight sm:text-5xl">
            {heading}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[--muted] sm:text-lg sm:leading-8">
            Curated for a luxury feel: generous spacing, premium imagery, and
            subtle motion that highlights the piece—never distracts from it.
          </p>
        </Reveal>
      </Container>

      <Container className="mt-12">
        {items.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p, idx) => (
              <Reveal key={p.slug} delay={0.03 * (idx % 6)}>
                <ProductCard product={p} priority={idx === 0} />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal>
            <div className="rounded-[2.5rem] border border-[color-mix(in_oklab,var(--fg),transparent_88%)] bg-[color-mix(in_oklab,var(--bg),white_4%)] p-10 sm:p-12">
              <div className="text-xs tracking-[0.24em] uppercase text-[color-mix(in_oklab,var(--fg),transparent_45%)]">
                Coming soon
              </div>
              <div className="mt-2 font-display text-3xl tracking-tight sm:text-4xl">
                New pieces are in progress.
              </div>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[--muted]">
                This collection is currently empty. We’re building inventory
                while attending school—check back soon, or browse what’s
                available now.
              </p>
              <div className="mt-7">
                <Link
                  href="/collections"
                  className="inline-flex items-center rounded-full border border-[color-mix(in_oklab,var(--fg),transparent_82%)] bg-[color-mix(in_oklab,var(--bg),white_6%)] px-5 py-3 text-sm tracking-wide hover:bg-[color-mix(in_oklab,var(--bg),white_10%)]"
                >
                  View current inventory →
                </Link>
              </div>
            </div>
          </Reveal>
        )}
      </Container>
    </div>
  );
}
