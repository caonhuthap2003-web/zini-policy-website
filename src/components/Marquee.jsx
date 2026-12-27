import { useLang } from "@/lib/i18n";

const VI = ["Guitar", "Cajon", "Phụ kiện", "Lớp học nhạc", "Meta Messenger", "Cloudflare Workers", "Google Sheets CRM", "Gemini", "Lưu trữ 10 ngày", "Quyền xoá dữ liệu"];
const EN = ["Guitars", "Cajons", "Accessories", "Music lessons", "Meta Messenger", "Cloudflare Workers", "Google Sheets CRM", "Gemini", "10-day retention", "Right to deletion"];

export const Marquee = () => {
  const { t } = useLang();
  const ITEMS = t(VI, EN);
  return (
  <div className="marquee overflow-hidden border-y border-[var(--line)] bg-[var(--yellow)] py-5 text-[var(--ink)]" data-testid="editorial-marquee" aria-hidden="true">
    <div className="marquee-track flex w-max">
      {[...ITEMS, ...ITEMS].map((t, i) => (
        <span key={i} className="font-display flex items-center gap-8 pr-8 text-2xl font-extrabold tracking-tight md:text-4xl">
          {t}
          <svg viewBox="0 0 24 24" className="h-6 w-6"><circle cx="8" cy="18" r="4" /><path d="M12 18V3l8 3" stroke="currentColor" strokeWidth="2.5" fill="none" /></svg>
        </span>
      ))}
    </div>
  </div>
  );
};
