import { SITE } from "@/config/site";

const E = `<strong>${SITE.contactEmail}</strong>`;

export const PRIVACY_EN = [
  { id: "pham-vi", title: "Scope", body: [
    `This policy explains how <strong>Zini Music Center</strong> ("Zini", "we") collects, uses, stores and protects information when you chat with the Zini Fanpage and the <strong>${SITE.assistant}</strong> on Meta Messenger.`,
    "It covers customer advice and support for guitars, cajons, music accessories and Zini's music lessons.",
  ]},
  { id: "du-lieu-thu-thap", title: "Information we collect", body: [
    "We only collect what is needed to answer and support you:",
    { list: [
      "<strong>Messenger profile information</strong> provided by Meta, such as display name and page-scoped user ID (PSID).",
      "<strong>Message content</strong> you send to the Fanpage, including questions about products, lessons, prices and schedules.",
      "<strong>Information you choose to share</strong>, such as phone number, area, purchase needs or lesson registration details.",
      "<strong>Minimal technical information</strong> such as message timestamps and processing status, used for operations and abuse prevention.",
    ]},
    { note: "Zini <strong>never</strong> asks for passwords, OTP codes, card numbers or bank details via Messenger. If anyone requests these in Zini's name, please do not share them." },
  ]},
  { id: "muc-dich", title: "How we use it", body: [
    { list: [
      "Answer questions and advise on guitars, cajons, accessories and music lessons.",
      "Record your needs, prepare quotes, and arrange lessons or product viewings when you ask.",
      "Hand the conversation over to Zini staff when direct help is needed.",
      "Improve response quality and keep the system safe and secure.",
    ]},
    "We <strong>do not sell</strong> your personal information and do not use it for purposes unrelated to supporting you.",
  ]},
  { id: "xu-ly", title: "How data is processed", body: [
    "To run the assistant on Messenger, data passes through these services:",
    { list: [
      "<strong>Meta Messenger</strong> — the channel for messages between you and the Zini Fanpage. Meta processes data under its own policies.",
      "<strong>Cloudflare Workers</strong> — receives message events from Messenger and coordinates processing between services.",
      "<strong>Gemini (Google)</strong> — the AI model used to understand questions and draft suggested replies. Only the content needed for the conversation is sent to Gemini.",
      "<strong>Google Sheets (Zini's CRM)</strong> — stores customer contact details and needs so the Zini team can follow up.",
    ]},
    "Access to the CRM and system configuration is limited to staff authorised by Zini. Technical access keys are protected and never published.",
  ]},
  { id: "luu-tru", title: "Retention period", body: [
    { note: "Ordinary customer data is kept for a maximum of <strong>10 days</strong> from the most recent interaction, then deleted from Google Sheets, the CRM and Zini-managed backups." },
    "Where the law requires longer retention (for example sales records, invoices, accounting obligations, complaints or disputes), Zini keeps only the necessary data, for the legally required period, and protects it securely.",
    "Message history shown in the Messenger app is stored by Meta under Meta's policies and your account settings.",
  ]},
  { id: "chia-se", title: "Sharing", body: [
    "Zini shares information only with the service providers listed above, as needed to run the assistant, or when required by a competent authority under applicable law.",
  ]},
  { id: "quyen", title: "Your rights", body: [
    { list: [
      "Know what data about you Zini holds.",
      "Ask us to correct inaccurate information.",
      "Withdraw consent and stop chatting with the AI assistant at any time; ask for a human staff member.",
      `Request deletion following the <a href="/huong-dan-xoa-du-lieu" class="text-[var(--yellow)] underline underline-offset-4">Data Deletion Instructions</a>.`,
    ]},
  ]},
  { id: "bao-mat", title: "Security", body: [
    "Zini applies reasonable measures such as restricted access, encrypted connections and keeping secrets separate from public code. No system is perfectly secure, but we will act and notify you promptly if an incident affects your data.",
  ]},
  { id: "tre-em", title: "Users under 16", body: [
    "For young students, we encourage a parent or guardian to communicate and provide lesson registration details.",
  ]},
  { id: "lien-he-chinh-sach", title: "Changes & contact", body: [
    "This policy may be updated when our service changes. The latest update date is always shown at the top of the page.",
    `For any question about customer data, please email: ${E}.`,
  ]},
];
