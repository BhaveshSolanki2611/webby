/**
 * Central site configuration: brand, contact details, social links, nav.
 * Edit this file to update contact info everywhere on the site.
 */

export const siteConfig = {
  name: "Webby",
  tagline: "Modern websites that win customers — built in days, not months.",
  description:
    "Webby designs and builds fast, modern, custom websites for businesses worldwide. Get a free custom demo ready in a week, then go live with a production-grade site engineered by a full-stack team.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://webby.dev",

  // Founder
  founder: {
    name: "Bhavesh Solanki",
    role: "Founder & CTO",
    image: "/founder.jpg",
    education: "B.Tech, Electronics & Communication (AI/ML), NSUT New Delhi",
    blurb:
      "Bhavesh is a full-stack engineer who builds AI-driven applications, blockchain platforms, and scalable web products. Previously a Founding Engineer (Part-Time, Apr–Sep 2026) at Robotronix & Scalability Technology (RAST), he builds production systems end-to-end — architecture, frontend, backend, databases, DevOps and AI. He codes every Webby project personally, so your website is built on enterprise-grade foundations from day one.",
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "AI / RAG",
      "Web3",
    ],
  },

  // Contact
  contact: {
    emailPrimary: "bhaveshsolanki26112004@gmail.com",
    emailOfficial: "webbymanagementofficial@gmail.com",
    whatsapp: "+91 8800359387",
    whatsappLink:
      "https://wa.me/918800359387?text=Hi%20Webby%2C%20I%27d%20like%20a%20free%20website%20demo%20for%20my%20business.",
    location: "New Delhi, India · Serving clients worldwide",
  },

  // Social / proof links
  social: {
    github: "https://github.com/BhaveshSolanki2611",
    linkedin: "https://www.linkedin.com/in/bhavesh-solanki-475628248/",
    vercel: "https://vercel.com/bhavesh-solankis-projects",
  },

  // Cal.com booking link (set NEXT_PUBLIC_CALCOM_LINK in env)
  calLink: process.env.NEXT_PUBLIC_CALCOM_LINK ?? "",

  nav: [
    { label: "How it works", href: "#how-it-works" },
    { label: "Work", href: "#work" },
    { label: "Why Webby", href: "#why" },
    { label: "Team", href: "#team" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
