import { Reveal } from "@/components/motion/Reveal";
import { ProductCard } from "@/components/ProductCard";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { PRODUCTS } from "@/lib/catalog";

export const metadata = {
  title: "Current Inventory — DNA Jewelry",
  description:
    "Browse DNA Jewelry's current inventory: moissanite, 925 silver, custom G-Shocks, and luxury watches.",
};

export default function CurrentInventoryPage() {
  return (
    <div>
      <Container className="pt-12 sm:pt-16">
        <Reveal>
          <Badge className="mb-5">In stock now</Badge>
          <h1 className="font-display text-4xl tracking-tight sm:text-5xl">
            Current inventory
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[--muted] sm:text-lg sm:leading-8">
            Everything we have available right now—custom G-Shocks, sterling
            silver, moissanite, and timepieces. Use the category bar above to
            filter by type.
          </p>
        </Reveal>
      </Container>

      <Container className="mt-10 sm:mt-12">
        {PRODUCTS.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((product, idx) => (
              <Reveal key={product.slug} delay={0.02 * (idx % 6)}>
                <ProductCard product={product} priority={idx < 3} />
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
                Inventory is being prepared.
              </div>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[--muted]">
                We&apos;re building stock while attending school—check back soon
                for new pieces.
              </p>
            </div>
          </Reveal>
        )}
      </Container>
    </div>
  );
}
