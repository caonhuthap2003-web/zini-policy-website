import { useEffect, useState } from "react";
import { MaskedLines, Reveal } from "./Motion";
import { Contact } from "./Contact";
import { Seo } from "./Seo";
import { SITE } from "@/config/site";
import { scrollToId } from "@/lib/lenis";
import { useLang } from "@/lib/i18n";

const Block = ({ b }) => {
  if (typeof b === "string") return <p dangerouslySetInnerHTML={{ __html: b }} />;
  if (b.list) return (
    <ul className="mb-5 space-y-2.5">
      {b.list.map((li, i) => (
        <li key={i} className="flex gap-3"><span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--yellow)]" /><span dangerouslySetInnerHTML={{ __html: li }} /></li>
      ))}
    </ul>
  );
  return (
    <div className="my-6 rounded-2xl border-l-4 border-[var(--yellow)] bg-[var(--ink-2)] p-5 text-[var(--paper)]" dangerouslySetInnerHTML={{ __html: b.note }} />
  );
};

const useActive = (ids) => {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: "-30% 0px -60% 0px" }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [ids]);
  return active;
};

const Toc = ({ sections, active, label }) => (
  <nav aria-label={label} className="lg:sticky lg:top-28" data-testid="policy-toc">
    <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--muted)]">{label}</p>
    <ol className="mt-4 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-0 lg:overflow-visible">
      {sections.map((s, i) => (
        <li key={s.id} className="shrink-0">
          <button onClick={() => scrollToId(s.id)} data-testid={`toc-link-${s.id}`}
            className={`flex w-full items-baseline gap-3 rounded-full border px-4 py-2 text-left text-sm transition-colors duration-300 lg:rounded-none lg:border-0 lg:border-l-2 lg:px-4 lg:py-2.5 ${active === s.id ? "border-[var(--yellow)] text-[var(--yellow)]" : "border-[var(--line)] text-[var(--muted)] hover:text-[var(--paper)]"}`}>
            <span className="font-mono text-xs">{String(i + 1).padStart(2, "0")}</span>
            <span className="whitespace-nowrap lg:whitespace-normal">{s.title}</span>
          </button>
        </li>
      ))}
    </ol>
  </nav>
);

export const PolicyLayout = ({ seo, kicker, titleLines, intro, sections, children, testId }) => {
  const { t } = useLang();
  const active = useActive(sections.map((s) => s.id));
  return (
    <div data-testid={testId}>
      <Seo {...seo} />
      <section className="relative overflow-hidden px-5 pb-16 pt-36 md:px-10 md:pb-24 md:pt-44">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full bg-[var(--yellow)] opacity-[0.12] blur-[120px]" />
        <div className="relative mx-auto max-w-7xl">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--yellow)]">{kicker}</p>
          <MaskedLines key={titleLines.join("|")} lines={titleLines} testId="policy-title"
            className="font-display mt-6 text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl lg:text-8xl" />
          <Reveal delay={0.5} className="mt-10 grid gap-6 border-t border-[var(--line)] pt-8 md:grid-cols-12">
            <p className="text-base text-[var(--muted)] md:col-span-7 md:text-lg">{intro}</p>
            <dl className="font-mono grid grid-cols-2 gap-4 text-xs md:col-span-5">
              <div><dt className="text-[var(--muted)]">{t("CẬP NHẬT", "UPDATED")}</dt><dd className="mt-1 text-[var(--paper)]">{SITE.updated}</dd></div>
              <div><dt className="text-[var(--muted)]">{t("ÁP DỤNG CHO", "APPLIES TO")}</dt><dd className="mt-1 text-[var(--paper)]">Zini Music Center & Zini AI</dd></div>
            </dl>
          </Reveal>
        </div>
      </section>
      {children}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-12 md:px-10 lg:grid-cols-12">
        <aside className="lg:col-span-4 xl:col-span-3"><Toc sections={sections} active={active} label={t("Mục lục", "Contents")} /></aside>
        <article className="prose-zini min-w-0 lg:col-span-8 xl:col-span-8 xl:col-start-5">
          {sections.map((s, i) => (
            <Reveal key={s.id} className="border-t border-[var(--line)] py-10 first:border-t-0 first:pt-0">
              <section id={s.id} data-testid={`policy-section-${s.id}`}>
                <div className="mb-5 flex items-baseline gap-4">
                  <span className="font-mono text-sm text-[var(--yellow)]">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">{s.title}</h2>
                </div>
                {s.body.map((b, j) => <Block key={j} b={b} />)}
              </section>
            </Reveal>
          ))}
        </article>
      </section>
      <Contact />
    </div>
  );
};
