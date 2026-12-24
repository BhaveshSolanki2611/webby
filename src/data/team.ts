import { siteConfig } from "./site";

export interface TeamMember {
  name: string;
  role: string;
  /** Short focus label shown as the eyebrow. */
  focus: string;
  image: string;
  blurb: string;
  skills: string[];
  education: string;
  links?: { linkedin?: string; github?: string; vercel?: string };
}

export const team: TeamMember[] = [
  {
    name: "Bhavesh Solanki",
    role: "Founder & CTO",
    focus: "Engineering & Product",
    image: "/founder.jpg",
    blurb:
      "Bhavesh is a full-stack engineer who builds AI-driven applications, blockchain platforms, and scalable web products. Previously a Founding Engineer (Part-Time, Apr–Sep 2026) at Robotronix & Scalability Technology (RAST), he builds production systems end-to-end — architecture, frontend, backend, databases, DevOps and AI. He codes every Webby project personally, so your website is built on enterprise-grade foundations from day one.",
    skills: ["React", "Next.js", "TypeScript", "Node.js", "AI / RAG", "Web3"],
    education: "B.Tech, Electronics & Communication (AI/ML), NSUT New Delhi",
    links: {
      linkedin: siteConfig.social.linkedin,
      github: siteConfig.social.github,
      vercel: siteConfig.social.vercel,
    },
  },
  {
    name: "Arjun Talan",
    role: "Co-Founder & Head of Business Operations",
    focus: "Operations & Client Success",
    image: "/cofounder.png",
    blurb:
      "Arjun runs the business side of Webby — client relationships, delivery coordination, and day-to-day operations. A BBA graduate with hands-on experience in financial-services operations (mutual funds, bonds, equities, PMS & AIFs) and enterprise technical advisory for global data-center clients, he keeps every project organised, on-time, and client-focused from the first call to launch.",
    skills: [
      "Business Operations",
      "Client Relations",
      "Financial Services",
      "Data Management",
      "Reporting",
      "Process & Delivery",
    ],
    education: "BBA, Maharishi Dayanand University",
  },
];
