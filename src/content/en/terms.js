import { SITE } from "@/config/site";

export const TERMS_EN = [
  { id: "chap-nhan", title: "Acceptance", body: [
    `By messaging the Zini Music Center Fanpage and chatting with the <strong>${SITE.assistant}</strong>, you agree to these terms and the <a href="/chinh-sach-bao-mat" class="text-[var(--yellow)] underline underline-offset-4">Privacy Policy</a>.`,
  ]},
  { id: "dich-vu", title: "Services provided", body: [
    "The assistant supports customers on Messenger with:",
    { list: [
      "Advice on guitars, cajons and music accessories.",
      "Information about music lessons, schedules and how to register.",
      "Recording requests so Zini staff can get back to you.",
    ]},
  ]},
  { id: "ai", title: "About the AI assistant", body: [
    "Some replies are generated automatically by artificial intelligence (Gemini). They are for reference and may be inaccurate or out of date.",
    { note: "Prices, stock, promotions, tuition and schedules are only valid once <strong>confirmed by Zini staff</strong>. You can always ask to talk to a real person." },
  ]},
  { id: "trach-nhiem", title: "User responsibilities", body: [
    { list: [
      "Provide truthful information when ordering or registering for lessons.",
      "Do not send unlawful, abusive or spam content, or attempt to exploit or manipulate the assistant.",
      "Do not send passwords, OTP codes, card details or unnecessary sensitive data via Messenger.",
    ]},
  ]},
  { id: "don-hang", title: "Orders & lessons", body: [
    "Purchases, deposits, returns and warranties follow the sales policy communicated by Zini staff at the time of the transaction. Chatting with the assistant does not by itself create a sales contract.",
  ]},
  { id: "tu-choi", title: "Suspension of support", body: [
    "Zini may pause automated replies or hand the conversation to staff when abuse or inappropriate content is detected, or during system maintenance.",
  ]},
  { id: "gioi-han", title: "Limitation of liability", body: [
    "To the extent permitted by law, Zini is not liable for losses arising from relying solely on automated replies not confirmed by staff, or from interruptions of third-party services such as Meta, Cloudflare or Google.",
  ]},
  { id: "thay-doi", title: "Changes & governing law", body: [
    "Zini may update these terms when needed. These terms are governed by the laws of Vietnam.",
    `Contact: <strong>${SITE.contactEmail}</strong>.`,
  ]},
];
