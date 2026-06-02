import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export const metadata = {
  title: "Order confirmed — DNA Jewelry",
};

export default function CheckoutSuccessPage() {
  return (
    <Container className="py-12 sm:py-16">
      <Reveal>
        <div className="mx-auto max-w-xl rounded-[2.5rem] border border-[color-mix(in_oklab,var(--fg),transparent_88%)] bg-[color-mix(in_oklab,var(--bg),white_4%)] p-10 sm:p-12 text-center">
          <div className="text-xs tracking-[0.24em] uppercase text-[color-mix(in_oklab,var(--fg),transparent_45%)]">
            Thank you
          </div>
          <h1 className="mt-2 font-display text-3xl tracking-tight sm:text-4xl">
            Payment received
          </h1>
          <p className="mt-4 text-base leading-7 text-[--muted]">
            We&apos;ve received your order and will email you when it ships.
            Custom G-Shocks are built in-house; jewelry ships from our
            production partners in about 1–3 weeks unless noted otherwise.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <ButtonLink href="/collections" size="lg">
              Continue shopping
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" size="lg">
              Questions?
            </ButtonLink>
          </div>
          <p className="mt-6 text-sm text-[color-mix(in_oklab,var(--fg),transparent_35%)]">
            Need help?{" "}
            <Link href="/contact" className="underline hover:text-[--fg]">
              Contact us
            </Link>
            .
          </p>
        </div>
      </Reveal>
    </Container>
  );
}
