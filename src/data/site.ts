export const siteConfig = {
  name: "Webby",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://webby-websites.netlify.app",
  title: "Webby — Web design, development, AI & motion studio",
  description: "An independent digital studio serving clients worldwide from New Delhi. Explore working examples of booking websites, web apps, AI tools and product films.",
  contact: {
    emailOfficial: "webbymanagementofficial@gmail.com",
    phone: "+91 88003 59387",
    whatsapp: "https://wa.me/918800359387",
    calLink: process.env.NEXT_PUBLIC_CALCOM_LINK || "",
  },
  social: {
    Instagram: "https://www.instagram.com/webby_websites/",
    YouTube: "https://www.youtube.com/@WebbyWebsites",
    GitHub: "https://github.com/BhaveshSolanki2611",
    LinkedIn: "https://www.linkedin.com/in/bhavesh-solanki-475628248/",
  }
} as const;

export const contact = siteConfig.contact;
export const social = siteConfig.social;
export const nav = [
  ["Work", "/#work"],
  ["Services", "/#services"],
  ["Studio", "/#studio"],
  ["FAQ", "/#faq"]
] as const;
