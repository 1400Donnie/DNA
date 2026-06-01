import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="py-20 sm:py-28">
      <div className="rounded-[2.5rem] border border-[color-mix(in_oklab,var(--fg),transparent_88%)] bg-[color-mix(in_oklab,var(--bg),white_4%)] p-10 sm:p-12">
        <div className="text-xs tracking-[0.24em] uppercase text-[color-mix(in_oklab,var(--fg),transparent_45%)]">
          404
        </div>
        <div className="mt-2 font-display text-3xl tracking-tight sm:text-4xl">
          Page not found
        </div>
        <p className="mt-4 max-w-xl text-base leading-7 text-[--muted]">
          The page you’re looking for doesn’t exist (or has moved). Browse
          current inventory to continue.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/collections" size="lg">
            View current inventory
          </ButtonLink>
          <ButtonLink href="/" variant="secondary" size="lg">
            Back to home
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}

