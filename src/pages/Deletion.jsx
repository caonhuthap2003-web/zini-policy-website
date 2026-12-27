import { useState } from "react";
import { Check, Copy, MessageCircle } from "lucide-react";
import { PolicyLayout } from "@/components/PolicyLayout";
import { Reveal } from "@/components/Motion";
import { DELETION, STEPS, TEMPLATE } from "@/content/deletion";
import { DELETION_EN, STEPS_EN, TEMPLATE_EN } from "@/content/en/deletion";
import { SITE } from "@/config/site";
import { useLang } from "@/lib/i18n";

const Steps = ({ steps }) => (
  <div className="grid gap-px overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--line)] md:grid-cols-2 lg:grid-cols-4" data-testid="deletion-steps">
    {steps.map((s, i) => (
      <Reveal key={s.n} delay={i * 0.08} className="group h-full">
        <div className="flex h-full flex-col bg-[var(--ink-2)] p-7 transition-colors duration-500 group-hover:bg-[var(--yellow)] group-hover:text-[var(--ink)]" data-testid={`deletion-step-${s.n}`}>
          <span className="font-display text-6xl font-extrabold text-[var(--yellow)] transition-colors duration-500 group-hover:text-[var(--ink)]">{s.n}</span>
          <h3 className="font-display mt-6 text-2xl font-bold">{s.t}</h3>
          <p className="mt-3 break-words text-sm leading-relaxed text-[#d6d6cf] transition-colors duration-500 group-hover:text-[var(--ink)]">{s.d}</p>
        </div>
      </Reveal>
    ))}
  </div>
);

const Template = ({ text }) => {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch (e) { setCopied(false); }
  };
  return (
    <Reveal className="mt-6 rounded-3xl border border-[var(--line)] bg-[var(--ink-2)] p-6 md:p-8" data-testid="deletion-template">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--yellow)]">{t("Mẫu tin nhắn yêu cầu", "Request message template")}</p>
        <div className="flex flex-wrap gap-3">
        <button onClick={copy} data-testid="deletion-request-copy-btn"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-5 py-2.5 text-sm font-semibold transition-colors duration-300 hover:border-[var(--yellow)] hover:text-[var(--yellow)]">
          {copied ? <Check size={16} /> : <Copy size={16} />}{copied ? t("Đã sao chép", "Copied") : t("Sao chép mẫu", "Copy template")}
        </button>
        <a href={SITE.messengerUrl} target="_blank" rel="noopener noreferrer" onClick={copy} data-testid="deletion-messenger-btn"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--yellow)] px-5 py-2.5 text-sm font-semibold text-[var(--ink)] transition-transform duration-300 hover:-translate-y-0.5">
          <MessageCircle size={16} />{t("Sao chép & mở Messenger", "Copy & open Messenger")}
        </a>
        </div>
      </div>
      <pre className="font-mono mt-5 whitespace-pre-wrap text-sm leading-7 text-[#d6d6cf]">{text}</pre>
    </Reveal>
  );
};

export default function Deletion() {
  const { t } = useLang();
  return (
    <PolicyLayout
      testId="deletion-page"
      seo={{ title: t("Hướng dẫn xoá dữ liệu", "Data Deletion Instructions"), path: "/huong-dan-xoa-du-lieu", description: t("Cách yêu cầu Zini Music Center xoá dữ liệu khỏi Google Sheets, CRM và bản sao lưu do Zini quản lý: gửi yêu cầu, xác minh, xoá và xác nhận.", "How to ask Zini Music Center to delete your data from Google Sheets, the CRM and Zini-managed backups: request, verify, delete, confirm.") }}
      kicker={t("Bản nhạc 03 — Xoá dữ liệu", "Track 03 — Data deletion")}
      titleLines={t(["Hướng dẫn", "xoá dữ liệu."], ["Data deletion", "instructions."])}
      intro={t("Bốn nhịp đơn giản để yêu cầu Zini xoá dữ liệu của bạn. Mọi yêu cầu đều được xác minh để bảo vệ chính bạn.", "Four simple beats to ask Zini to delete your data. Every request is verified to protect you.")}
      sections={t(DELETION, DELETION_EN)}
    >
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-10">
        <Steps steps={t(STEPS, STEPS_EN)} />
        <Template text={t(TEMPLATE, TEMPLATE_EN)} />
      </section>
    </PolicyLayout>
  );
}
