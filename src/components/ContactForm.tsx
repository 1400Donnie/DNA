"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

function Field({
  label,
  placeholder,
  type = "text",
  name,
  defaultValue,
  required,
}: {
  label: string;
  placeholder: string;
  type?: string;
  name: string;
  defaultValue?: string;
  required?: boolean;
}) {
  return (
    <label className="block space-y-2">
      <div className="text-xs tracking-[0.24em] uppercase text-[color-mix(in_oklab,var(--fg),transparent_45%)]">
        {label}
      </div>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        defaultValue={defaultValue}
        required={required}
        className="h-12 w-full rounded-2xl border border-[color-mix(in_oklab,var(--fg),transparent_86%)] bg-[color-mix(in_oklab,var(--bg),white_5%)] px-4 text-sm text-[--fg] placeholder:text-[color-mix(in_oklab,var(--fg),transparent_55%)] focus:outline-none focus:ring-2 focus:ring-[--accent] focus:ring-offset-2 focus:ring-offset-[--bg]"
      />
    </label>
  );
}

type Props = {
  defaultProduct?: string;
  defaultLength?: string;
  defaultPrice?: string;
};

export function ContactForm({
  defaultProduct,
  defaultLength,
  defaultPrice,
}: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState("");

  const defaultMessage = [
    defaultProduct ? `I'm interested in: ${defaultProduct}` : null,
    defaultLength ? `Length / size: ${defaultLength}` : null,
    defaultPrice ? `Listed price: ${defaultPrice}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          interest: data.get("interest"),
          budget: data.get("budget"),
          message: data.get("message"),
          product: data.get("product") || defaultProduct,
          length: data.get("length") || defaultLength,
          price: data.get("price") || defaultPrice,
        }),
      });

      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error ?? "Something went wrong.");
      }

      setStatus("success");
      form.reset();
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Could not send your inquiry.",
      );
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-[2.5rem] border border-[color-mix(in_oklab,var(--fg),transparent_88%)] bg-[color-mix(in_oklab,var(--bg),white_4%)] p-8 sm:p-10"
    >
      {defaultProduct ? (
        <div className="mb-6 rounded-2xl border border-[color-mix(in_oklab,var(--fg),transparent_88%)] bg-[color-mix(in_oklab,var(--bg),white_6%)] px-4 py-3 text-sm leading-6 text-[color-mix(in_oklab,var(--fg),transparent_18%)]">
          <span className="text-xs tracking-[0.24em] uppercase text-[color-mix(in_oklab,var(--fg),transparent_45%)]">
            Inquiring about
          </span>
          <div className="mt-1 font-medium text-[--fg]">{defaultProduct}</div>
          {defaultLength ? <div>Length / size: {defaultLength}</div> : null}
          {defaultPrice ? <div>Listed price: {defaultPrice}</div> : null}
        </div>
      ) : null}

      <input type="hidden" name="product" value={defaultProduct ?? ""} />
      <input type="hidden" name="length" value={defaultLength ?? ""} />
      <input type="hidden" name="price" value={defaultPrice ?? ""} />

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" name="name" placeholder="Your name" required />
        <Field
          label="Email"
          name="email"
          type="email"
          placeholder="you@example.com"
          required
        />
      </div>
      <div className="mt-6">
        <Field
          label="Interest"
          name="interest"
          placeholder="Custom G-Shocks / Watches / Gold / 925 Silver / Moissanite"
          defaultValue={defaultProduct ? "Purchase inquiry" : undefined}
        />
      </div>

      <label className="mt-6 block space-y-2">
        <div className="text-xs tracking-[0.24em] uppercase text-[color-mix(in_oklab,var(--fg),transparent_45%)]">
          Message
        </div>
        <textarea
          name="message"
          placeholder="Describe the piece, sizing, and any details that matter."
          rows={6}
          required
          defaultValue={defaultMessage || undefined}
          className="w-full resize-none rounded-2xl border border-[color-mix(in_oklab,var(--fg),transparent_86%)] bg-[color-mix(in_oklab,var(--bg),white_5%)] px-4 py-3 text-sm text-[--fg] placeholder:text-[color-mix(in_oklab,var(--fg),transparent_55%)] focus:outline-none focus:ring-2 focus:ring-[--accent] focus:ring-offset-2 focus:ring-offset-[--bg]"
        />
      </label>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" className="h-12 px-6" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send inquiry"}
        </Button>
        <div className="text-xs tracking-[0.18em] uppercase text-[color-mix(in_oklab,var(--fg),transparent_45%)]">
          Santa Barbara, CA · Founded 2026
        </div>
      </div>

      {status === "success" ? (
        <p
          className="mt-5 text-sm leading-6 text-[--fg]"
          role="status"
        >
          Thanks — your inquiry was sent. We&apos;ll get back to you within 24–72
          hours.
        </p>
      ) : null}

      {status === "error" ? (
        <p className="mt-5 text-sm leading-6 text-red-700" role="alert">
          {errorMessage}
        </p>
      ) : null}

      <p
        className={cn(
          "mt-5 text-xs leading-6 text-[color-mix(in_oklab,var(--fg),transparent_55%)]",
          status === "success" && "hidden",
        )}
      >
        Your message is emailed directly to our team. We never share your details
        with third parties.
      </p>
    </form>
  );
}
