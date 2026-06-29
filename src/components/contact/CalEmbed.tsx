"use client";

import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { CalendarClock, MessageCircle, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";

export function CalEmbed() {
  const calLink = siteConfig.calLink;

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

  // Fallback when no Cal.com link is configured yet.
  if (!calLink) {
    return (
      <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl glass p-8 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20">
          <CalendarClock size={26} />
        </span>
        <h3 className="mt-5 text-xl font-semibold">Prefer to book a call?</h3>
        <p className="mt-2 max-w-sm text-sm text-fg-muted">
          Pick a time that suits you — message us and we&apos;ll schedule a quick, no-pressure
          discovery call around your time zone.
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

  return (
    <div className="overflow-hidden rounded-2xl glass">
      <Cal
        calLink={calLink}
        style={{ width: "100%", height: "100%", minHeight: "560px", overflow: "scroll" }}
        config={{ layout: "month_view", theme: "dark" }}
      />
    </div>
  );
}
