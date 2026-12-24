"use client";

import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { CalendarClock, MessageCircle, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";

function BookingContactFallback({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <div className="rounded-2xl glass px-5 py-4 text-center">
        <p className="text-sm text-fg-muted">
          If available slots don&apos;t load, request a discovery call directly:
        </p>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
          <a
            href={siteConfig.contact.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-medium text-[#04121a] transition-colors hover:bg-primary-strong"
          >
            <MessageCircle size={15} /> Book via WhatsApp
          </a>
          <a
            href={`mailto:${siteConfig.contact.emailOfficial}?subject=Discovery%20call%20with%20Webby`}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-5 py-2 text-xs font-medium text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
          >
            <Mail size={15} /> Email to schedule
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl glass p-8 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20">
        <CalendarClock size={26} />
      </span>
      <h3 className="mt-5 text-xl font-semibold">Prefer to book a call?</h3>
      <p className="mt-2 max-w-sm text-sm text-fg-muted">
        Online scheduling is temporarily unavailable. Request a discovery call via WhatsApp or
        email and we&apos;ll confirm a time around your time zone.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href={siteConfig.contact.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-[#04121a] transition-colors hover:bg-primary-strong"
        >
          <MessageCircle size={17} /> Book via WhatsApp
        </a>
        <a
          href={`mailto:${siteConfig.contact.emailOfficial}?subject=Discovery%20call%20with%20Webby`}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-fg-muted transition-colors hover:text-fg hover:border-line-strong"
        >
          <Mail size={17} /> Email to schedule
        </a>
      </div>
    </div>
  );
}

export function CalEmbed() {
  const calLink = siteConfig.calLink.trim();

  useEffect(() => {
    if (!calLink) return;
    (async () => {
      const cal = await getCalApi();
      cal("ui", {
        theme: "dark",
        cssVarsPerTheme: {
          dark: { "cal-brand": "#22d3ee" },
          light: { "cal-brand": "#22d3ee" },
        },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, [calLink]);

  if (!calLink) {
    return <BookingContactFallback />;
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-hidden rounded-2xl glass">
        <Cal
          calLink={calLink}
          style={{ width: "100%", height: "100%", minHeight: "560px", overflow: "scroll" }}
          config={{ layout: "month_view", theme: "dark" }}
        />
      </div>
      <BookingContactFallback compact />
    </div>
  );
}
