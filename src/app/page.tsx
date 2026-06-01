import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { ProductCard } from "@/components/ProductCard";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { PRODUCTS } from "@/lib/catalog";

export default function Home() {
  const gshocks = PRODUCTS.filter((p) => p.category === "more");

  return (
    <div>
      <section className="relative overflow-hidden border-b border-[color-mix(in_oklab,var(--fg),transparent_88%)] bg-white">
        <Container className="py-[15px]">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <Reveal className="max-w-2xl">
              <p className="mb-4 text-[11px] tracking-[0.18em] uppercase text-black">
                Santa Barbara · Founded 2026
              </p>
              <h1 className="font-display text-3xl leading-tight tracking-tight sm:text-5xl">
                Custom G-Shocks, built your way.
              </h1>
              <div className="mt-8">
                <ButtonLink
                  href="/collections/more"
                  size="lg"
                  className="h-14 px-8 text-lg sm:h-16 sm:px-10 sm:text-xl"
                >
                  Shop Custom Watches
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal
              delay={0.05}
              className="flex shrink-0 flex-col items-center lg:items-end"
            >
              <a
                href="https://www.instagram.com/dnajewelry.co"
                target="_blank"
                rel="noopener noreferrer"
                className="mb-4 inline-flex items-center gap-1.5 text-sm tracking-[0.12em] text-[color-mix(in_oklab,var(--fg),transparent_42%)] transition hover:text-[color-mix(in_oklab,var(--fg),transparent_28%)] sm:text-base"
              >
                <Image
                  src="/images/instagram-icon.png"
                  alt=""
                  width={24}
                  height={24}
                  className="h-6 w-6 shrink-0 brightness-0 opacity-[0.42]"
                />
                @DNAjewelry.co
              </a>
              <div className="relative h-56 w-56 bg-white sm:h-72 sm:w-72 md:h-80 md:w-80 lg:mr-[2%] lg:h-96 lg:w-96 xl:h-[28rem] xl:w-[28rem]">
                <Image
                  src="/images/landing-bg.png"
                  alt="Ornate jewelry filigree design"
                  fill
                  priority
                  className="object-contain object-center invert opacity-80"
                  sizes="(max-width: 640px) 224px, (max-width: 1024px) 320px, 448px"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section id="shop" className="scroll-mt-24">
        <Container className="py-10 sm:py-12">
          <Reveal>
            <div className="text-xs tracking-[0.24em] uppercase text-[color-mix(in_oklab,var(--fg),transparent_45%)]">
              Available now
            </div>
            <h2 className="mt-2 font-display text-2xl tracking-tight sm:text-3xl">
              Product showcase
            </h2>
          </Reveal>

          <div className="mt-8 grid w-full gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {gshocks.map((product, idx) => (
              <Reveal key={product.slug} className="w-full" delay={0.04 * idx}>
                <ProductCard
                  product={product}
                  size="lg"
                  priority={idx === 0}
                />
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <p className="mt-8 text-sm text-[--muted]">
              <Link href="/contact" className="underline underline-offset-4 hover:text-[--fg]">
                Contact us
              </Link>{" "}
              to purchase or ask about sizing and condition.
            </p>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
