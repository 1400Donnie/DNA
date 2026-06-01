import Link from "next/link";
import { cn } from "@/lib/utils";

export function CartIconLink({ className }: { className?: string }) {
  return (
    <Link
      href="/cart"
      aria-label="Cart"
      className={cn(
        "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[color-mix(in_oklab,var(--fg),transparent_82%)] bg-[color-mix(in_oklab,var(--bg),white_6%)] text-[color-mix(in_oklab,var(--fg),transparent_18%)] transition hover:bg-[color-mix(in_oklab,var(--bg),white_10%)] hover:text-[--fg]",
        className,
      )}
    >
      <CartIcon />
    </Link>
  );
}

function CartIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M6 6h15l-1.5 9h-12L6 6Z" />
      <path d="M6 6 5 3H2" />
      <circle cx="9" cy="20" r="1" />
      <circle cx="18" cy="20" r="1" />
    </svg>
  );
}
