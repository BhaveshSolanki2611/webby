import { Mail, MessageCircle, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/contact/ContactForm";
import { CalEmbed } from "@/components/contact/CalEmbed";
import { siteConfig } from "@/data/site";

export function Contact() {
  const { contact } = siteConfig;

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Get started"
          title="Let's build your website"
          subtitle="Tell us about your business and the features you'd love. We'll build a free demo and book a call to walk you through it."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <ContactForm />
          <CalEmbed />
        </div>

        {/* Direct contact — reach us on either email or WhatsApp */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <a
            href={`mailto:${contact.emailOfficial}`}
            className="group flex items-center gap-3 rounded-2xl border border-line bg-bg-card/60 p-5 transition-colors hover:border-line-strong"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
              <Mail size={20} />
            </span>
            <span className="min-w-0">
              <span className="block text-xs text-fg-faint">Business email</span>
              <span className="block truncate text-sm text-fg-muted group-hover:text-fg">
                {contact.emailOfficial}
              </span>
            </span>
          </a>

          <a
            href={`mailto:${contact.emailPrimary}`}
            className="group flex items-center gap-3 rounded-2xl border border-line bg-bg-card/60 p-5 transition-colors hover:border-line-strong"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
              <Mail size={20} />
            </span>
            <span className="min-w-0">
              <span className="block text-xs text-fg-faint">Founder email</span>
              <span className="block truncate text-sm text-fg-muted group-hover:text-fg">
                {contact.emailPrimary}
              </span>
            </span>
          </a>

          <a
            href={contact.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-2xl border border-line bg-bg-card/60 p-5 transition-colors hover:border-line-strong"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
              <MessageCircle size={20} />
            </span>
            <span className="min-w-0">
              <span className="block text-xs text-fg-faint">WhatsApp</span>
              <span className="block truncate text-sm text-fg-muted group-hover:text-fg">
                {contact.whatsapp}
              </span>
            </span>
          </a>
        </div>

        <p className="mt-5 flex items-center justify-center gap-2 text-center text-sm text-fg-faint">
          <MapPin size={15} className="text-primary" /> {contact.location}
        </p>
      </div>
    </section>
  );
}
