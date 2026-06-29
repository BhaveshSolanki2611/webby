import { Github, Linkedin, Mail, MessageCircle, Triangle } from "lucide-react";
import { Logo } from "./Logo";
import { siteConfig } from "@/data/site";

export function Footer() {
  const { contact, social, nav } = siteConfig;
  const year = 2026;

  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-fg-muted leading-relaxed">
              {siteConfig.tagline}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-full border border-line p-2.5 text-fg-muted transition-colors hover:text-fg hover:border-line-strong"
              >
                <Github size={18} />
              </a>
              <a
                href={social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-full border border-line p-2.5 text-fg-muted transition-colors hover:text-fg hover:border-line-strong"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={social.vercel}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vercel"
                className="rounded-full border border-line p-2.5 text-fg-muted transition-colors hover:text-fg hover:border-line-strong"
              >
                <Triangle size={16} />
              </a>
            </div>
          </div>

          {/* Nav */}
          <div>
            <h3 className="text-sm font-semibold text-fg">Explore</h3>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-fg-muted transition-colors hover:text-fg"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contact" className="text-sm text-fg-muted hover:text-fg">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-fg">Get in touch</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`mailto:${contact.emailOfficial}`}
                  className="flex items-center gap-2.5 text-sm text-fg-muted transition-colors hover:text-fg"
                >
                  <Mail size={16} className="text-primary" />
                  {contact.emailOfficial}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.emailPrimary}`}
                  className="flex items-center gap-2.5 text-sm text-fg-muted transition-colors hover:text-fg"
                >
                  <Mail size={16} className="text-primary" />
                  {contact.emailPrimary}
                </a>
              </li>
              <li>
                <a
                  href={contact.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-fg-muted transition-colors hover:text-fg"
                >
                  <MessageCircle size={16} className="text-primary" />
                  {contact.whatsapp}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 text-sm text-fg-faint sm:flex-row">
          <p>
            © {year} Webby. Crafted by {siteConfig.founder.name}.
          </p>
          <div className="flex items-center gap-5">
            <a href="/privacy" className="transition-colors hover:text-fg-muted">
              Privacy
            </a>
            <a href="/terms" className="transition-colors hover:text-fg-muted">
              Terms
            </a>
            <span>{contact.location}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
