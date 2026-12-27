import { Link } from "react-router-dom";
import { SITE } from "@/config/site";

export const LogoMark = ({ className = "h-9 w-9" }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <rect width="64" height="64" rx="14" fill="#FFD400" />
    <path d="M16 18h30L22 42h20" fill="none" stroke="#0A0A0A" strokeWidth="6" strokeLinecap="square" />
    <circle cx="44" cy="46" r="5" fill="#0A0A0A" />
    <path d="M49 46V20" stroke="#0A0A0A" strokeWidth="3" />
  </svg>
);

export const Logo = ({ testId = "logo-link" }) => (
  <Link to="/" data-testid={testId} className="group flex items-center gap-3" aria-label="Zini Music Center — Trang chủ">
    <span className="block h-11 w-11 overflow-hidden rounded-xl bg-[#FFCC00] transition-transform duration-500 group-hover:-rotate-6">
      <img src={SITE.logoUrl} alt="Logo Zini Music Center" width="44" height="44" className="h-full w-full scale-[1.55] object-cover" />
    </span>
    <span className="leading-none">
      <span className="font-display block text-lg font-extrabold tracking-tight">ZINI</span>
      <span className="font-mono block text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">Music Center</span>
    </span>
  </Link>
);
