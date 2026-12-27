import { SITE } from "@/config/site";

export const STEPS_EN = [
  { n: "01", t: "Send a request", d: `Message "Data deletion request" to the Zini Fanpage on Messenger, or email ${SITE.contactEmail}.` },
  { n: "02", t: "Verification", d: "Zini verifies you are the data owner: through the same Messenger account you chatted with, or by matching the phone number/details you provided." },
  { n: "03", t: "Deletion", d: "Your information is deleted from Google Sheets, the CRM and Zini-managed backups." },
  { n: "04", t: "Confirmation", d: "Zini confirms the result through the same channel you used to send the request." },
];

export const TEMPLATE_EN = `Data deletion request — Zini Music Center
Full name / Facebook name: ...
Phone number given to Zini (if any): ...
Most recent contact date: ...
I request deletion of all my personal data held by Zini.`;

export const DELETION_EN = [
  { id: "du-lieu-bi-xoa", title: "Data that will be deleted", body: [
    { list: [
      "Your contact details and needs in Zini's <strong>Google Sheets / CRM</strong>.",
      "Conversation records and processing status kept by Zini's system.",
      "Related backups <strong>directly managed by Zini</strong>.",
    ]},
  ]},
  { id: "xac-minh", title: "Verification process", body: [
    "To prevent anyone else from deleting or accessing your data, Zini only acts after verifying the data owner. We ask only for the minimum information needed and <strong>never</strong> ask for passwords or OTP codes.",
  ]},
  { id: "thoi-gian", title: "Processing time", body: [
    "Zini acknowledges your request within <strong>3 working days</strong> and completes deletion as soon as possible, no later than <strong>15 days</strong> after successful verification.",
    "Even without a request, ordinary customer data is automatically deleted after a maximum of <strong>10 days</strong> under the Privacy Policy.",
  ]},
  { id: "ngoai-le", title: "Exceptions", body: [
    { note: "Some information may be kept where required by law, such as invoices, transaction records, accounting obligations or complaint handling. This data is limited to what is necessary and deleted when the legal period ends. Zini will tell you if this applies." },
  ]},
  { id: "messenger", title: "Messenger history", body: [
    "Messages shown in the Messenger app are stored by Meta. You can delete the conversation in Messenger yourself; this does not automatically delete data in Zini's systems, so please send a request using the steps above.",
  ]},
];
