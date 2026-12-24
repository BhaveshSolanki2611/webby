"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send, AlertCircle } from "lucide-react";
import { contactSchema, type ContactInput } from "@/lib/validation";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const budgets = [
  "Not sure yet",
  "Under ₹25,000 / $300",
  "₹25,000 – ₹75,000 / $300 – $1,000",
  "₹75,000 – ₹2,00,000 / $1,000 – $2,500",
  "₹2,00,000+ / $2,500+",
];

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { budget: "Not sure yet" },
  });

  async function onSubmit(data: ContactInput) {
    setStatus("submitting");
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json?.error ?? "Something went wrong. Please try again.");
      }
      setStatus("success");
      reset();
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl glass p-10 text-center">
        <CheckCircle2 size={48} className="text-success" />
        <h3 className="mt-4 text-xl font-semibold">Message sent! 🎉</h3>
        <p className="mt-2 max-w-sm text-sm text-fg-muted">
          Thanks for reaching out. We&apos;ll get back to you within 24 hours to set up your
          free demo. For anything urgent, message us on WhatsApp.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-medium text-primary hover:text-fg"
        >
          Send another message
        </button>
      </div>
    );
  }

  const fieldClass =
    "w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-sm text-fg placeholder:text-fg-faint outline-none transition-colors focus:border-primary/60 focus:ring-2 focus:ring-primary/20";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="rounded-2xl glass p-6 sm:p-8" noValidate>
      {/* Honeypot — visually hidden, must stay empty */}
      <div className="absolute left-[-9999px]" aria-hidden>
        <label htmlFor="company">Company (leave blank)</label>
        <input
          id="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          suppressHydrationWarning
          {...register("company")}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
            Name <span className="text-primary">*</span>
          </label>
          <input
            id="name"
            placeholder="Jane Doe"
            required
            aria-required="true"
            className={fieldClass}
            suppressHydrationWarning
            {...register("name")}
          />
          {errors.name && <FieldError msg={errors.name.message} />}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
            Email <span className="text-primary">*</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="jane@business.com"
            required
            aria-required="true"
            className={fieldClass}
            suppressHydrationWarning
            {...register("email")}
          />
          {errors.email && <FieldError msg={errors.email.message} />}
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="business" className="mb-1.5 block text-sm font-medium">
            Business / project
          </label>
          <input
            id="business"
            placeholder="Your business name"
            className={fieldClass}
            suppressHydrationWarning
            {...register("business")}
          />
        </div>
        <div>
          <label htmlFor="budget" className="mb-1.5 block text-sm font-medium">
            Budget range
          </label>
          <select
            id="budget"
            className={cn(fieldClass, "appearance-none")}
            suppressHydrationWarning
            {...register("budget")}
          >
            {budgets.map((b) => (
              <option key={b} value={b} className="bg-bg-elevated text-fg">
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
          Tell us what you want to build <span className="text-primary">*</span>
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="I run a bakery and need an online store with ordering. I love clean, modern designs…"
          required
          aria-required="true"
          className={cn(fieldClass, "resize-y")}
          suppressHydrationWarning
          {...register("message")}
        />
        {errors.message && <FieldError msg={errors.message.message} />}
      </div>

      {status === "error" && serverError && (
        <div className="mt-4 flex items-start gap-2 rounded-xl border border-error/30 bg-error/10 p-3 text-sm text-error">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <div>
            {serverError}{" "}
            <a
              href={siteConfig.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Message us on WhatsApp
            </a>
            .
          </div>
        </div>
      )}

      <button
        type="submit"
        suppressHydrationWarning
        disabled={status === "submitting"}
        className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary font-medium text-[#04121a] transition-all hover:bg-primary-strong hover:shadow-[0_8px_40px_-6px_rgba(34,211,238,0.7)] disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <Loader2 size={18} className="animate-spin" /> Sending…
          </>
        ) : (
          <>
            Send & get my free demo <Send size={17} />
          </>
        )}
      </button>
      <p className="mt-3 text-center text-xs text-fg-faint">
        We&apos;ll only use your details to reply about your project. No spam, ever.
      </p>
    </form>
  );
}

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return <p className="mt-1.5 text-xs text-error">{msg}</p>;
}
