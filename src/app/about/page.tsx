import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";

export const metadata = {
  title: "About — DNA Jewelry",
  description:
    "DNA Jewelry is a Santa Barbara atelier founded in 2026 by Donovan Andrews, Aiden Moreno, and Nate Zabala—built while attending school.",
};

export default function AboutPage() {
  return (
    <div>
      <Container className="pt-12 sm:pt-16">
        <Reveal>
          <Badge className="mb-5">About</Badge>
          <h1 className="font-display text-4xl tracking-tight sm:text-5xl">
            A student-run atelier with a luxury standard.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[--muted] sm:text-lg sm:leading-8">
            DNA Jewelry was founded in 2026 in Santa Barbara, CA by Donovan
            Andrews, Aiden Moreno, and Nate Zabala. We’re operating while
            attending school—so every drop is
            intentionally small, obsessively finished, and built to feel
            premium in-hand.
          </p>
        </Reveal>
      </Container>

      <Container className="mt-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[2.5rem] border border-[color-mix(in_oklab,var(--fg),transparent_86%)] bg-[--card] shadow-[0_55px_140px_rgba(0,0,0,.55)]">
              <div className="relative aspect-[16/11]">
                <Image
                  src="/images/about-founders.png"
                  alt="DNA Jewelry founders Donovan Andrews, Aiden Moreno, and Nate Zabala"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,.75),transparent_55%)]" />
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-5">
            <Reveal>
              <div className="space-y-7 rounded-3xl border border-[color-mix(in_oklab,var(--fg),transparent_88%)] bg-[color-mix(in_oklab,var(--bg),white_4%)] p-7">
                <div>
                  <div className="text-xs tracking-[0.24em] uppercase text-[color-mix(in_oklab,var(--fg),transparent_45%)]">
                    Founders
                  </div>
                  <div className="mt-2 text-sm leading-7 text-[color-mix(in_oklab,var(--fg),transparent_18%)]">
                    Donovan Andrews · Aiden Moreno · Nate Zabala
                  </div>
                </div>
                <div>
                  <div className="text-xs tracking-[0.24em] uppercase text-[color-mix(in_oklab,var(--fg),transparent_45%)]">
                    Location
                  </div>
                  <div className="mt-2 text-sm leading-7 text-[color-mix(in_oklab,var(--fg),transparent_18%)]">
                    Santa Barbara, California
                  </div>
                </div>
                <div>
                  <div className="text-xs tracking-[0.24em] uppercase text-[color-mix(in_oklab,var(--fg),transparent_45%)]">
                    Focus
                  </div>
                  <div className="mt-2 text-sm leading-7 text-[color-mix(in_oklab,var(--fg),transparent_18%)]">
                    Custom G-Shocks · Precious Metals
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>

      <Container className="mt-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="text-xs tracking-[0.24em] uppercase text-[color-mix(in_oklab,var(--fg),transparent_45%)]">
              Standards
            </div>
            <h2 className="mt-2 font-display text-3xl tracking-tight sm:text-4xl">
              Subtle details, unmistakable finish.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-7">
            <div className="grid gap-6 sm:grid-cols-2">
              {[
                {
                  title: "Proportion-first design",
                  body: "Each piece is sketched and refined for wearability—so it reads premium from every angle.",
                },
                {
                  title: "Luxury surface work",
                  body: "Brushed vs. polish contrast, crisp edges, and clean transitions—no shortcuts.",
                },
                {
                  title: "Brilliance, not flash",
                  body: "Moissanite chosen and set for light performance—designed to elevate, not distract.",
                },
                {
                  title: "Small drops, high intent",
                  body: "We build while in school—limited runs let us focus on quality and presentation.",
                },
              ].map((x) => (
                <div
                  key={x.title}
                  className="rounded-3xl border border-[color-mix(in_oklab,var(--fg),transparent_88%)] bg-[color-mix(in_oklab,var(--bg),white_4%)] p-7"
                >
                  <div className="font-display text-lg tracking-tight">{x.title}</div>
                  <p className="mt-3 text-sm leading-7 text-[--muted]">{x.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </div>
  );
}

