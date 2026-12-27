import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import { NAV, SITE } from "@/config/site";
import { useLang } from "@/lib/i18n";

export const Footer = () => {
  const { t } = useLang();
  return (
  <footer className="border-t border-[var(--line)] bg-[#060606]" data-testid="site-footer">
    <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-12 md:px-10">
      <div className="md:col-span-5">
        <Logo testId="footer-logo-link" />
        <p className="mt-5 max-w-sm text-sm leading-relaxed text-[var(--muted)]">
          {t(`Trung tâm guitar, cajon, phụ kiện và lớp học nhạc. Trợ lý ${SITE.assistant} hỗ trợ khách hàng qua Messenger.`, `Guitars, cajons, accessories and music lessons. ${SITE.assistant} supports customers on Messenger.`)}
        </p>
      </div>
      <nav className="md:col-span-4" aria-label={t("Chính sách", "Policies")}>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--yellow)]">{t("Chính sách", "Policies")}</p>
        <ul className="mt-4 space-y-3">
          {NAV.map((n) => (
            <li key={n.to}>
              <Link to={n.to} data-testid={`footer-${n.id}-link`} className="text-[var(--paper)] underline-offset-4 transition-colors hover:text-[var(--yellow)] hover:underline">{t(n.label, n.en)}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="md:col-span-3">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--yellow)]">{t("Liên hệ dữ liệu", "Data contact")}</p>
        <a href={`mailto:${SITE.contactEmail}`} className="mt-4 block break-all text-sm text-[var(--paper)] hover:text-[var(--yellow)]" data-testid="footer-email">{SITE.contactEmail}</a>
        <a href={SITE.messengerUrl} target="_blank" rel="noopener noreferrer" className="mt-2 block text-sm text-[var(--paper)] hover:text-[var(--yellow)]" data-testid="footer-messenger-link">Messenger: m.me/zinimusic</a>
      </div>
    </div>
    <div className="mx-auto flex max-w-7xl flex-col gap-2 border-t border-[var(--line)] px-5 py-6 text-xs text-[var(--muted)] md:flex-row md:justify-between md:px-10">
      <span>© 2026 {SITE.brand}. {t("Mọi quyền được bảo lưu.", "All rights reserved.")}</span>
      <span>{t("Cập nhật lần cuối", "Last updated")}: {SITE.updated}</span>
    </div>
  </footer>
  );
};
