import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";

export const metadata = {
  title: "Cart — DNA Jewelry",
};

export default function CartPage() {
  return (
    <Container className="py-12 sm:py-16">
      <Reveal>
        <div className="rounded-[2.5rem] border border-[color-mix(in_oklab,var(--fg),transparent_88%)] bg-[color-mix(in_oklab,var(--bg),white_4%)] p-10 sm:p-12">
          <div className="text-xs tracking-[0.24em] uppercase text-[color-mix(in_oklab,var(--fg),transparent_45%)]">
            Cart
          </div>
          <h1 className="mt-2 font-display text-3xl tracking-tight sm:text-4xl">
            Your cart is empty
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-[--muted]">
            When you&apos;re ready to order, pieces you add will appear here.
            Browse the catalog to find your next piece.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/collections" size="lg">
              Browse inventory
            </ButtonLink>
            <ButtonLink href="/" variant="secondary" size="lg">
              Back to home
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </Container>
  );
}
