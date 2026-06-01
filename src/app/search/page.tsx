import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { ProductCard } from "@/components/ProductCard";
import { Container } from "@/components/ui/Container";
import { searchProducts } from "@/lib/catalog";

type Props = {
  searchParams: Promise<{ q?: string }>;
};

export async function generateMetadata({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";

  return {
    title: query ? `Search: ${query} — DNA Jewelry` : "Search — DNA Jewelry",
  };
}

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";
  const results = query ? searchProducts(query) : [];

  return (
    <Container className="py-12 sm:py-16">
      <Reveal>
        <div className="text-xs tracking-[0.24em] uppercase text-[color-mix(in_oklab,var(--fg),transparent_45%)]">
          Search
        </div>
        <h1 className="mt-2 font-display text-4xl tracking-tight sm:text-5xl">
          {query ? `Results for “${query}”` : "Find a piece"}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[--muted]">
          {query
            ? results.length
              ? `${results.length} product${results.length === 1 ? "" : "s"} matched your search.`
              : "No products matched. Try another name, material, or category."
            : "Use the search bar in the header to browse the catalog by name, material, or category."}
        </p>
      </Reveal>

      {results.length ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((product, idx) => (
            <Reveal key={product.slug} delay={0.03 * (idx % 6)}>
              <ProductCard product={product} priority={idx === 0} />
            </Reveal>
          ))}
        </div>
      ) : query ? (
        <Reveal className="mt-10">
          <Link
            href="/collections"
            className="inline-flex items-center rounded-full border border-[color-mix(in_oklab,var(--fg),transparent_82%)] bg-[color-mix(in_oklab,var(--bg),white_6%)] px-5 py-3 text-sm tracking-wide hover:bg-[color-mix(in_oklab,var(--bg),white_10%)]"
          >
            Browse current inventory →
          </Link>
        </Reveal>
      ) : null}
    </Container>
  );
}
