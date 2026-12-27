import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { NAV } from "@/config/site";
import { scrollToId } from "@/lib/lenis";
import { useLang } from "@/lib/i18n";

const LangToggle = ({ testId }) => {
  const { lang, setLang } = useLang();
  return (
    <div className="font-mono flex rounded-full border border-[var(--line)] p-1 text-xs" role="group" aria-label="Ngôn ngữ / Language" data-testid={testId}>
      {["vi", "en"].map((l) => (
        <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} data-testid={`${testId}-${l}`}
          className={`rounded-full px-3 py-1.5 uppercase transition-colors duration-300 ${lang === l ? "bg-[var(--paper)] text-[var(--ink)]" : "text-[var(--muted)] hover:text-[var(--paper)]"}`}>{l}</button>
      ))}
    </div>
  );
};

const linkCls = ({ isActive }) =>
  `relative px-3 py-2 text-sm font-medium transition-colors duration-300 ${isActive ? "text-[var(--yellow)]" : "text-[var(--paper)] hover:text-[var(--yellow)]"}`;

export const Nav = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { t } = useLang();
  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] bg-[#0a0a0a]/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <Logo testId="nav-logo-link" />
        <nav className="hidden items-center gap-1 md:flex" aria-label="Điều hướng chính">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={linkCls} data-testid={`nav-${n.id}-link`}>{t(n.label, n.en)}</NavLink>
          ))}
          <button
            onClick={() => scrollToId("lien-he")}
            data-testid="nav-contact-btn"
            className="ml-2 rounded-full bg-[var(--yellow)] px-5 py-2 text-sm font-semibold text-[var(--ink)] transition-transform duration-300 hover:-translate-y-0.5"
          >
            {t("Liên hệ", "Contact")}
          </button>
          <div className="ml-3"><LangToggle testId="lang-toggle" /></div>
        </nav>
        <div className="flex items-center gap-2 md:hidden">
        <LangToggle testId="lang-toggle-mobile" />
        <button className="p-2" onClick={() => setOpen((v) => !v)} aria-label={t("Mở menu", "Open menu")} aria-expanded={open} data-testid="nav-mobile-toggle">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-[var(--line)] md:hidden"
            data-testid="nav-mobile-menu"
          >
            <div className="flex flex-col px-5 py-4">
              {NAV.map((n, i) => (
                <NavLink key={n.to} to={n.to} data-testid={`nav-mobile-${n.id}-link`}
                  className={({ isActive }) => `font-display flex items-baseline gap-4 border-b border-[var(--line)] py-4 text-2xl font-bold ${isActive ? "text-[var(--yellow)]" : ""}`}>
                  <span className="font-mono text-xs text-[var(--muted)]">0{i + 1}</span>{t(n.label, n.en)}
                </NavLink>
              ))}
              <button onClick={() => { setOpen(false); scrollToId("lien-he"); }} data-testid="nav-mobile-contact-btn"
                className="mt-5 rounded-full bg-[var(--yellow)] py-3 font-semibold text-[var(--ink)]">{t("Liên hệ Zini", "Contact Zini")}</button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
