import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";

export const metadata = {
  title: "Contact — DNA Jewelry",
  description: "Contact DNA Jewelry in Santa Barbara for inquiries and appointments.",
};

type Props = {
  searchParams: Promise<{
    product?: string;
    length?: string;
    price?: string;
  }>;
};

export default async function ContactPage({ searchParams }: Props) {
  const { product, length, price } = await searchParams;

  return (
    <div>
      <Container className="pt-12 sm:pt-16">
        <Reveal>
          <Badge className="mb-5">Contact</Badge>
          <h1 className="font-display text-4xl tracking-tight sm:text-5xl">
            Inquiries & appointments
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[--muted] sm:text-lg sm:leading-8">
            Tell us what you&apos;re looking for— Custom G Shocks, Luxury
            Watches, Gold or 925 Silver, Moissanite, and more. We&apos;ll respond
            with availability, a timeline, and next steps.
          </p>
        </Reveal>
      </Container>

      <Container className="mt-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-7">
            <ContactForm
              defaultProduct={product}
              defaultLength={length}
              defaultPrice={price}
            />
          </Reveal>

          <Reveal className="lg:col-span-5">
            <div className="space-y-6 rounded-[2.5rem] border border-[color-mix(in_oklab,var(--fg),transparent_88%)] bg-[color-mix(in_oklab,var(--bg),white_4%)] p-8 sm:p-10">
              <div>
                <div className="text-xs tracking-[0.24em] uppercase text-[color-mix(in_oklab,var(--fg),transparent_45%)]">
                  Response time
                </div>
                <div className="mt-2 text-sm leading-7 text-[color-mix(in_oklab,var(--fg),transparent_18%)]">
                  Typically within 24–72 hours.
                </div>
              </div>
              <div className="h-[1px] w-full bg-[color-mix(in_oklab,var(--fg),transparent_90%)]" />
              <div>
                <div className="text-xs tracking-[0.24em] uppercase text-[color-mix(in_oklab,var(--fg),transparent_45%)]">
                  What to include
                </div>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-[--muted]">
                  <li>Preferred category (G-Shocks, watches, gold, silver, moissanite)</li>
                  <li>Ring or chain sizing (if known)</li>
                </ul>
              </div>
              <div className="h-[1px] w-full bg-[color-mix(in_oklab,var(--fg),transparent_90%)]" />
              <div>
                <div className="text-xs tracking-[0.24em] uppercase text-[color-mix(in_oklab,var(--fg),transparent_45%)]">
                  Studio
                </div>
                <div className="mt-2 text-sm leading-7 text-[color-mix(in_oklab,var(--fg),transparent_18%)]">
                  Santa Barbara, CA
                  <br />
                  By appointment
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </div>
  );
}
