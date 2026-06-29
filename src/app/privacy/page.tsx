import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Webby collects, uses, and protects your information.",
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 pb-24 pt-32 sm:px-6">
      <h1 className="text-3xl font-semibold sm:text-4xl">Privacy Policy</h1>
      <p className="mt-3 text-sm text-fg-faint">Last updated: June 2026</p>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-fg-muted [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-fg [&_a]:text-primary">
        <section className="space-y-3">
          <p>
            This policy explains what information {siteConfig.name} (&quot;we&quot;, &quot;us&quot;)
            collects when you use this website, why we collect it, and the choices you have.
            We keep data collection to the minimum needed to respond to you.
          </p>
        </section>

        <section className="space-y-3">
          <h2>Information we collect</h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <strong className="text-fg">Contact details you give us</strong> — when you submit
              the contact form, we collect your name, email, and any business details, budget,
              or message you choose to share.
            </li>
            <li>
              <strong className="text-fg">Booking details</strong> — if you schedule a call, our
              scheduling provider (Cal.com) processes the information needed to book it.
            </li>
            <li>
              <strong className="text-fg">Usage analytics</strong> — privacy-friendly, aggregated
              analytics (via Vercel Analytics) help us understand traffic. These do not identify
              you personally.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2>How we use it</h2>
          <p>
            We use your information solely to reply to your enquiry, prepare your free demo,
            schedule calls, and improve the website. We do not sell your data or use it for
            unrelated marketing.
          </p>
        </section>

        <section className="space-y-3">
          <h2>Service providers</h2>
          <p>
            We rely on trusted third parties to operate this site: <strong className="text-fg">Vercel</strong>{" "}
            (hosting & analytics), <strong className="text-fg">Resend</strong> (email delivery),
            and <strong className="text-fg">Cal.com</strong> (scheduling). Each processes data
            only as needed to provide their service.
          </p>
        </section>

        <section className="space-y-3">
          <h2>Data retention</h2>
          <p>
            We keep contact enquiries only as long as needed to assist you and for reasonable
            business records, then delete them. You can ask us to delete your data at any time.
          </p>
        </section>

        <section className="space-y-3">
          <h2>Your rights</h2>
          <p>
            Depending on where you live (including under the GDPR), you may have the right to
            access, correct, or delete your personal data, or to object to its processing. To
            exercise any of these, email us at{" "}
            <a href={`mailto:${siteConfig.contact.emailOfficial}`}>
              {siteConfig.contact.emailOfficial}
            </a>
            .
          </p>
        </section>

        <section className="space-y-3">
          <h2>Contact</h2>
          <p>
            Questions about this policy? Reach us at{" "}
            <a href={`mailto:${siteConfig.contact.emailOfficial}`}>
              {siteConfig.contact.emailOfficial}
            </a>{" "}
            or on WhatsApp at {siteConfig.contact.whatsapp}.
          </p>
        </section>

        <p className="border-t border-line pt-6 text-xs text-fg-faint">
          This document is a general template provided for transparency and should be reviewed
          by a qualified professional before relying on it for legal compliance.
        </p>
      </div>
    </article>
  );
}
