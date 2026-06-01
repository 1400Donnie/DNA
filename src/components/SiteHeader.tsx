import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { CartIconLink } from "@/components/CartIconLink";
import { CategoryNav } from "@/components/CategoryNav";
import { HeaderSearch } from "@/components/HeaderSearch";
import { MobileNav } from "@/components/MobileNav";

const headerLinkClass =
  "relative inline-block pb-1 text-sm tracking-wide text-[color-mix(in_oklab,var(--fg),transparent_18%)] transition-[transform,color] duration-200 ease-out hover:-translate-y-0.5 hover:text-[--fg] after:pointer-events-none after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[--fg] after:transition-transform after:duration-200 hover:after:scale-x-100";

function HeaderLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={cn(headerLinkClass, className)}>
      {children}
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[color-mix(in_oklab,var(--fg),transparent_88%)] bg-[color-mix(in_oklab,var(--bg),transparent_15%)] backdrop-blur-xl">
      <Container className="relative flex h-[72px] items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="group inline-flex items-baseline gap-2">
            <span className="font-display text-lg tracking-[0.22em] text-[--fg]">
              DNA
            </span>
            <span className="text-xs tracking-[0.24em] uppercase text-[color-mix(in_oklab,var(--fg),transparent_45%)]">
              Jewelry
            </span>
            <span className="ml-2 inline-block h-[1px] w-10 bg-[linear-gradient(90deg,var(--accent),transparent)] opacity-0 transition-opacity group-hover:opacity-100" />
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <HeaderLink href="/collections">Current inventory</HeaderLink>
            <HeaderLink href="/about">About</HeaderLink>
            <HeaderLink href="/contact">Contact</HeaderLink>
          </nav>
        </div>

        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <HeaderSearch />
          <CartIconLink />
          <MobileNav />
        </div>
      </Container>
      <Suspense fallback={null}>
        <CategoryNav />
      </Suspense>
    </header>
  );
}

