import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MessageCircle } from "lucide-react";
import { SITE } from "@/config/site";
import { useLang } from "@/lib/i18n";
import { Reveal } from "./Motion";

export const Contact = () => {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(SITE.contactEmail); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch (e) { setCopied(false); }
  };

  return (
    <section id="lien-he" className="staff mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32" data-testid="contact-section">
      <Reveal className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--yellow)]">Coda — {t("Liên hệ", "Contact")}</p>
          <h2 className="font-display mt-4 text-4xl font-extrabold leading-[1.02] tracking-tight md:text-5xl">
            {t("Có câu hỏi về dữ liệu của bạn?", "Questions about your data?")}
          </h2>
          <p className="mt-6 max-w-md text-[var(--muted)]">
            {t("Đội ngũ Zini Music Center tiếp nhận mọi câu hỏi về quyền riêng tư, điều khoản và yêu cầu xoá dữ liệu. Vui lòng không gửi mật khẩu hay thông tin thanh toán qua email hoặc Messenger.", "The Zini Music Center team handles all questions about privacy, terms and data deletion requests. Please never send passwords or payment details by email or Messenger.")}
          </p>
        </div>
        <div className="grid gap-4 lg:col-span-7">
          <div className="rounded-3xl border border-[var(--line)] bg-[var(--ink-2)] p-7 md:p-9">
            <div className="flex items-center gap-3 text-[var(--muted)]"><Mail size={18} /><span className="font-mono text-xs uppercase tracking-[0.2em]">{t("Email dữ liệu khách hàng", "Customer data email")}</span></div>
            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <a href={`mailto:${SITE.contactEmail}`} data-testid="contact-email-link" className="font-display break-all text-lg font-bold transition-colors hover:text-[var(--yellow)] sm:text-2xl md:text-3xl">{SITE.contactEmail}</a>
              <button onClick={copy} data-testid="contact-email-copy-btn"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[var(--line)] px-5 py-3 text-sm font-semibold transition-colors duration-300 hover:border-[var(--yellow)] hover:text-[var(--yellow)]">
                {copied ? <Check size={16} /> : <Copy size={16} />}{copied ? t("Đã sao chép", "Copied") : t("Sao chép", "Copy")}
              </button>
            </div>
          </div>
          <div className="rounded-3xl border border-[var(--line)] bg-[var(--ink-2)] p-7 md:p-9" data-testid="contact-messenger-card">
            <div className="flex items-center gap-3 text-[var(--muted)]"><MessageCircle size={18} /><span className="font-mono text-xs uppercase tracking-[0.2em]">Messenger</span></div>
            <p className="mt-4 text-lg">{t("Nhắn tin trực tiếp cho Fanpage chính thức của Zini Music Center. Bạn có thể yêu cầu gặp nhân viên thật bất cứ lúc nào.", "Message the official Zini Music Center Fanpage directly. You can ask for a real staff member at any time.")}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={SITE.messengerUrl} target="_blank" rel="noopener noreferrer" data-testid="contact-messenger-btn"
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--yellow)] px-6 py-3 font-semibold text-[var(--ink)] transition-transform duration-300 hover:-translate-y-0.5">
                <MessageCircle size={18} />{t("Mở Messenger", "Open Messenger")}<ArrowUpRight size={16} className="transition-transform duration-300 group-hover:rotate-45" />
              </a>
              <a href={SITE.fanpageUrl} target="_blank" rel="noopener noreferrer" data-testid="contact-fanpage-link"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-6 py-3 text-sm font-semibold transition-colors duration-300 hover:border-[var(--yellow)] hover:text-[var(--yellow)]">facebook.com/zinimusic</a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};
