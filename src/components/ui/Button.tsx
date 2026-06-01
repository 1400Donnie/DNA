import Link from "next/link";
import { cn } from "@/lib/utils";

type CommonProps = {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
};

const styles = {
  base: "inline-flex items-center justify-center whitespace-nowrap rounded-full transition will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[--accent] focus-visible:ring-offset-2 focus-visible:ring-offset-[--bg] disabled:pointer-events-none disabled:opacity-50",
  variant: {
    primary:
      "bg-[--fg] text-[--bg] shadow-[0_8px_24px_rgba(0,0,0,.12)] hover:translate-y-[-1px] hover:bg-[color-mix(in_oklab,var(--fg),white_14%)]",
    secondary:
      "border border-[color-mix(in_oklab,var(--fg),transparent_75%)] bg-[color-mix(in_oklab,var(--bg),white_6%)] text-[--fg] hover:translate-y-[-1px] hover:border-[color-mix(in_oklab,var(--fg),transparent_55%)] hover:bg-[color-mix(in_oklab,var(--fg),transparent_94%)]",
    ghost:
      "text-[--fg] hover:bg-[color-mix(in_oklab,var(--fg),transparent_92%)]",
  },
  size: {
    sm: "h-10 px-4 text-sm",
    md: "h-11 px-5 text-sm",
    lg: "h-12 px-6 text-base",
  },
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & CommonProps) {
  return (
    <button
      className={cn(styles.base, styles.variant[variant], styles.size[size], className)}
      {...props}
    />
  );
}

export function ButtonLink({
  className,
  variant = "primary",
  size = "md",
  ...props
}: React.ComponentProps<typeof Link> & CommonProps) {
  return (
    <Link
      className={cn(styles.base, styles.variant[variant], styles.size[size], className)}
      {...props}
    />
  );
}

