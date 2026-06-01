import { cn } from "@/lib/utils";

export function Badge({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-[color-mix(in_oklab,var(--fg),transparent_78%)] bg-[color-mix(in_oklab,var(--bg),white_6%)] px-3 py-1 text-[11px] tracking-[0.18em] uppercase text-[color-mix(in_oklab,var(--fg),white_10%)]",
        className,
      )}
      {...props}
    />
  );
}

