import Link from "next/link";
import { Container } from "@/components/ui/Container";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-[color-mix(in_oklab,var(--fg),transparent_88%)] bg-[color-mix(in_oklab,var(--bg),black_3%)]">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="font-display text-xl tracking-[0.22em]">DNA Jewelry</div>
            <p className="mt-3 max-w-md text-sm leading-7 text-[color-mix(in_oklab,var(--fg),transparent_34%)]">
              Founded in 2026 in Santa Barbara, CA by Donovan Andrews, Aiden
              Moreno, and Nate Zabala.
              Built while attending school—crafted with obsessive attention to
              finish, proportion, and presence.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 md:col-span-7">
            <div className="space-y-3">
              <div className="text-xs tracking-[0.22em] uppercase text-[color-mix(in_oklab,var(--fg),transparent_40%)]">
                Shop
              </div>
              <div className="space-y-2 text-sm">
                <Link className="block hover:text-[--fg]" href="/collections">
                  Current inventory
                </Link>
                <Link className="block hover:text-[--fg]" href="/collections/silver">
                  925 Silver
                </Link>
                <Link
                  className="block hover:text-[--fg]"
                  href="/collections/moissanite"
                >
                  Moissanite
                </Link>
                <Link
                  className="block hover:text-[--fg]"
                  href="/collections/watches"
                >
                  New Watches
                </Link>
                <Link className="block hover:text-[--fg]" href="/collections/more">
                  Custom G-Shocks
                </Link>
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-xs tracking-[0.22em] uppercase text-[color-mix(in_oklab,var(--fg),transparent_40%)]">
                Company
              </div>
              <div className="space-y-2 text-sm">
                <Link className="block hover:text-[--fg]" href="/about">
                  About
                </Link>
                <Link className="block hover:text-[--fg]" href="/contact">
                  Contact
                </Link>
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-xs tracking-[0.22em] uppercase text-[color-mix(in_oklab,var(--fg),transparent_40%)]">
                Studio
              </div>
              <div className="space-y-2 text-sm text-[color-mix(in_oklab,var(--fg),transparent_24%)]">
                <div>Santa Barbara, CA</div>
                <div>Operating while in school</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[color-mix(in_oklab,var(--fg),transparent_90%)] pt-8 text-xs text-[color-mix(in_oklab,var(--fg),transparent_45%)] md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} DNA Jewelry. All rights reserved.</div>
          <div className="flex items-center gap-5">
            <span className="tracking-[0.18em] uppercase">Privacy</span>
            <span className="tracking-[0.18em] uppercase">Terms</span>
            <span className="tracking-[0.18em] uppercase">Care</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}

