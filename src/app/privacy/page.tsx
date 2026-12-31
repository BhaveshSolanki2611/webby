import {pageMeta} from "@/lib/page-meta";
import {contact} from "@/data/site";
export const metadata=pageMeta("/privacy/","Privacy and project enquiries","See how Webby handles enquiry details, uploaded files and questions asked in the studio guide, and how to get in touch about your information.");
export default function Privacy(){
 return <article className="article">
  <h1>Privacy</h1><p>Updated 29 December 2026</p>
  <h2>Project enquiries</h2>
  <p>We use your name, chosen contact details and project information to reply, understand the work and prepare a proposal or demo. A budget, reference link, target date and file are optional. Only upload material you can share. Leave out sensitive records, passwords, IDs and payment details.</p>
  <p>Submitting the form sends your brief to Webby’s private inbox. The team may add project notes, status and payment references to manage the work. We do not sell your information or add you to unrelated marketing lists.</p>
  <h2>Storage and access</h2>
  <p>Netlify hosts this site and stores encrypted enquiries and attachments. Only authorised studio staff should use the inbox. Our hosting provider processes technical information such as IP addresses and request times for delivery, abuse prevention and diagnostics. We may keep private backups. We review records when a project closes and keep them only as needed for follow-up, agreements and accounting.</p>
  <p>If email notifications are enabled, Resend delivers a new-enquiry alert containing the reference number. We do not include the attachment or project details in that alert.</p>
  <h2>Ask Webby</h2>
  <p>The guide answers in English or Hinglish using public Webby pages. It works on your device and has no access to enquiries. An English model already installed in a supported browser may select sentences from these sources. No conversation is sent to an AI service. Close the guide to clear the chat.</p>
  <p>You can select a service or ask for an editable English outline. When moving between pages, the link can include a service number, a public example identifier and flags for the guide and outline. It never includes your messages. The form uses the browser’s region to suggest a budget currency. You can change it. Your device’s time zone is filled only on request. You decide what to submit.</p>
  <h2>Cookies and other sites</h2>
  <p>The private admin area uses a limited-duration session cookie. There are no advertising trackers on this site. If you choose email, WhatsApp, a scheduling service or a social or project link, the provider you open handles that interaction under its own policies.</p>
  <h2>Your choices</h2>
  <p>To ask what we hold, correct a detail, request deletion or stop follow-up, email <a href={"mailto:"+contact.emailOfficial}>{contact.emailOfficial}</a>. Include your reference if available. We may need to verify the request or retain records required for existing obligations.</p>
 </article>;
}
