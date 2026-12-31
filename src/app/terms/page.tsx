import {pageMeta} from "@/lib/page-meta";
import { siteConfig } from "@/data/site";

export const metadata=pageMeta("/terms/","Terms of service","Read the terms for using Webby’s site, requesting a preview and agreeing on project scope, payment, handover and ownership.");

export default function TermsPage() {
  return (
    <article className="article">
      <h1>Terms of Service</h1>
      <p>Updated June 2026</p>

      <div>
        <section>
          <p>
            These terms govern your use of the {siteConfig.name} website and any services you
            request through it. By contacting us or requesting a demo, you agree to these terms.
          </p>
        </section>

        <section>
          <h2>Free demo</h2>
          <p>
            Our free demo is provided to help you evaluate working with us. It is offered as-is,
            without obligation on either side. A demo does not constitute a final product and may
            use placeholder content or limited functionality.
          </p>
        </section>

        <section>
          <h2>Project scope &amp; quotes</h2>
          <p>
            Any paid work is governed by a separate written agreement or quote that defines the
            scope, deliverables, timeline, and price. Quotes are valid for the period stated and
            may change if requirements change.
          </p>
        </section>

        <section>
          <h2>Ownership</h2>
          <p>
            On full payment for a completed project, ownership of the delivered website code and
            content transfers to you, except for third-party components, libraries, and services
            which remain under their respective licenses.
          </p>
        </section>

        <section>
          <h2>Acceptable use</h2>
          <p>
            You agree not to misuse this website, including attempting to disrupt it, submit
            malicious content, or use the contact form for spam or unlawful purposes.
          </p>
        </section>

        <section>
          <h2>Limitation of liability</h2>
          <p>
            To the maximum extent permitted by law, {siteConfig.name} is not liable for indirect
            or consequential damages arising from use of this website. Services are provided with
            reasonable skill and care.
          </p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>
            Questions about these terms? Email{" "}
            <a href={`mailto:${siteConfig.contact.emailOfficial}`}>
              {siteConfig.contact.emailOfficial}
            </a>
            .
          </p>
        </section>

        <p>
          This document is a general template provided for transparency and should be reviewed by
          a qualified professional before relying on it for legal compliance.
        </p>
      </div>
    </article>
  );
}
