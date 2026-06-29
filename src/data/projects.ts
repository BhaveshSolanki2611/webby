/**
 * Portfolio data — real, shipped work by the Webby founder.
 * Descriptions are reframed around the business capability each project proves.
 * `liveUrl` points at the actual deployed app; `repoUrl` at the source.
 *
 * Honesty note: only the Analyst Portfolio is third-party client work. The rest
 * are real products/apps the founder designed & shipped — presented as proof of
 * capability, not as paid client engagements.
 */

export type ProjectCategory =
  | "Client Work"
  | "AI & Automation"
  | "Blockchain / Web3"
  | "3D & Visualization"
  | "Web Apps";

export interface Project {
  id: string;
  title: string;
  /** One–two sentence, client-friendly outcome description. */
  description: string;
  tags: string[];
  category: ProjectCategory;
  repoUrl?: string;
  liveUrl?: string;
  featured: boolean;
  /** Two hex stops used for the card's gradient visual. */
  accent: [string, string];
}

export const projects: Project[] = [
  {
    id: "gs-portfolio",
    title: "Analyst Portfolio",
    description:
      "A polished personal-brand website for a data analyst, built to turn credentials into consulting leads. Animated, 3D-accented, and fully responsive.",
    tags: ["Next.js 14", "Three.js", "Framer Motion", "Tailwind"],
    category: "Client Work",
    repoUrl: "https://github.com/BhaveshSolanki2611/GS-portfolio",
    liveUrl: "https://gracy-portfolio-fawn.vercel.app",
    featured: true,
    accent: ["#22d3ee", "#a855f7"],
  },
  {
    id: "robotronix",
    title: "Robotronix",
    description:
      "A modern marketing & product site for a robotics and inspection-technology venture — built for a fast, immersive first impression.",
    tags: ["TypeScript", "Next.js", "Vercel"],
    category: "Web Apps",
    repoUrl: "https://github.com/BhaveshSolanki2611/robotronix",
    liveUrl: "https://robotronix-seven.vercel.app",
    featured: true,
    accent: ["#a855f7", "#4f7cff"],
  },
  {
    id: "ask-my-pdf",
    title: "Ask My PDF — AI Document Assistant",
    description:
      "Upload a document and get instant, grounded answers with citations — a retrieval-augmented AI assistant that never makes things up. Ideal for support and knowledge bases.",
    tags: ["Next.js", "RAG", "pgvector", "OpenAI"],
    category: "AI & Automation",
    repoUrl: "https://github.com/BhaveshSolanki2611/ask-my-pdf",
    liveUrl: "https://ask-my-pdf-beta-five.vercel.app",
    featured: true,
    accent: ["#4f7cff", "#22d3ee"],
  },
  {
    id: "credit-card-rec",
    title: "AI Credit-Card Advisor",
    description:
      "An AI system that analyses spending patterns and recommends the best cards through a chat interface — with WhatsApp delivery built in. Shows how AI can drive real conversions.",
    tags: ["React 19", "Node.js", "DeepSeek AI", "Twilio"],
    category: "AI & Automation",
    repoUrl: "https://github.com/BhaveshSolanki2611/Credit-Card-Recommendation",
    liveUrl: "https://credit-card-recommendation.vercel.app",
    featured: true,
    accent: ["#34d399", "#22d3ee"],
  },
  {
    id: "solana-token",
    title: "Solana Token Platform",
    description:
      "A production-ready platform to create and manage custom blockchain tokens, with wallet integration and a live management dashboard. Enterprise-grade Web3, made simple.",
    tags: ["React", "Solana web3.js", "Node.js", "MongoDB"],
    category: "Blockchain / Web3",
    repoUrl: "https://github.com/BhaveshSolanki2611/Solana_Token_Creation_Platform",
    liveUrl: "https://solana-token-creation-platform-ten.vercel.app",
    featured: true,
    accent: ["#a855f7", "#f472b6"],
  },
  {
    id: "shadow-wallet",
    title: "ShadowWallet — Privacy Wallet",
    description:
      "A multi-chain crypto wallet using zero-knowledge proofs for private transfers, with a real-time dashboard and secure key management. Advanced cryptography, friendly UX.",
    tags: ["TypeScript", "zk-SNARKs", "Wagmi", "Ethers.js"],
    category: "Blockchain / Web3",
    repoUrl: "https://github.com/BhaveshSolanki2611/ShadowWallet",
    featured: true,
    accent: ["#4f7cff", "#a855f7"],
  },
  {
    id: "digital-twin",
    title: "Digital Twin 3D Viewer",
    description:
      "View interactive 3D CAD models (STL/STEP) right in the browser — no software install needed. Files stay client-side for privacy. 3D engineering on the web.",
    tags: ["Three.js", "WebGL", "Vite", "TypeScript"],
    category: "3D & Visualization",
    repoUrl: "https://github.com/BhaveshSolanki2611/digital-twin-viewer",
    liveUrl: "https://digital-twin-viewer-chi.vercel.app",
    featured: true,
    accent: ["#22d3ee", "#4f7cff"],
  },
  {
    id: "xeno-crm",
    title: "CRM & Campaigns",
    description:
      "A CRM for marketing teams: segment audiences, launch targeted campaigns, and track results from one dashboard. Software that scales with the business.",
    tags: ["React", "Node.js", "Express", "MySQL"],
    category: "Web Apps",
    repoUrl: "https://github.com/BhaveshSolanki2611/xeno-crm-campaign-manager",
    featured: false,
    accent: ["#f472b6", "#a855f7"],
  },
  {
    id: "react-movie",
    title: "Movie Discovery App",
    description:
      "A fast, responsive movie-discovery app with live search and rich detail pages, powered by a third-party API. Clean, modern consumer UX.",
    tags: ["React", "Vite", "TMDB API"],
    category: "Web Apps",
    repoUrl: "https://github.com/BhaveshSolanki2611/React-Movie-Web-App",
    liveUrl: "https://react-movie-web-app-opal.vercel.app",
    featured: false,
    accent: ["#4f7cff", "#22d3ee"],
  },
  {
    id: "weatherwave",
    title: "WeatherWave",
    description:
      "A real-time weather app with 5-day forecasts, air quality, and dark mode — demonstrating live data integration and a delightful responsive interface.",
    tags: ["JavaScript", "OpenWeather API", "Responsive"],
    category: "Web Apps",
    repoUrl: "https://github.com/BhaveshSolanki2611/WeatherWave-App",
    liveUrl: "https://weather-wave-app-theta.vercel.app",
    featured: false,
    accent: ["#22d3ee", "#34d399"],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export const projectCategories: ProjectCategory[] = [
  "Client Work",
  "AI & Automation",
  "Blockchain / Web3",
  "3D & Visualization",
  "Web Apps",
];
