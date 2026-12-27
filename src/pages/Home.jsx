import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Clock, ShieldCheck, Trash2, FileText } from "lucide-react";
import { MaskedLines, Reveal } from "@/components/Motion";
import { Marquee } from "@/components/Marquee";
import { Contact } from "@/components/Contact";
import { Seo } from "@/components/Seo";
import { SITE } from "@/config/site";
import { useLang } from "@/lib/i18n";

const Hero = () => {
  const { t } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section ref={ref} className="relative overflow-hidden px-5 pb-20 pt-32 md:px-10 md:pt-40" data-testid="home-hero">
      <div className="pointer-events-none absolute left-1/2 top-10 h-[640px] w-[640px] -translate-x-1/2 rounded-full bg-[var(--yellow)] opacity-[0.10] blur-[140px]" />
      <div className="relative mx-auto grid max-w-7xl items-end gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
            className="font-mono inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2 text-xs uppercase tracking-[0.2em] text-[var(--yellow)]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--yellow)]" /> {SITE.assistant}
          </motion.p>
          <MaskedLines key={t("vi", "en")} lines={t(["Dữ liệu của bạn,", "giữ đúng nhịp."], ["Your data,", "kept in tune."])} testId="home-hero-title"
            className="font-display mt-8 text-5xl font-extrabold leading-[0.92] tracking-tight sm:text-7xl lg:text-[7.5rem]" />
          <Reveal delay={0.55}>
            <p className="mt-8 max-w-xl text-base text-[var(--muted)] md:text-lg">
              {t("Trung tâm chính sách của Zini Music Center — minh bạch về cách trợ lý AI trên Messenger hỗ trợ bạn chọn guitar, cajon, phụ kiện và lớp học nhạc.", "The Zini Music Center policy hub — transparent about how our AI assistant on Messenger helps you choose guitars, cajons, accessories and music lessons.")}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/chinh-sach-bao-mat" data-testid="hero-privacy-cta"
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--yellow)] px-7 py-4 font-semibold text-[var(--ink)] transition-transform duration-300 hover:-translate-y-0.5">
                {t("Đọc chính sách", "Read the policy")} <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:rotate-45" />
              </Link>
              <Link to="/huong-dan-xoa-du-lieu" data-testid="hero-deletion-cta"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-7 py-4 font-semibold transition-colors duration-300 hover:border-[var(--yellow)] hover:text-[var(--yellow)]">
                {t("Yêu cầu xoá dữ liệu", "Request data deletion")}
              </Link>
            </div>
          </Reveal>
        </div>
        <div className="lg:col-span-5" style={{ perspective: 1200 }} onMouseMove={onMove} onMouseLeave={() => { mx.set(0); my.set(0); }}>
          <motion.div style={{ rotateX: rx, rotateY: ry }} initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }}
            transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-[var(--line)]">
            <motion.img style={{ y, scale: 1.2 }} src="/img/hero.jpg" alt={t("Đàn guitar dưới ánh đèn studio ấm", "Guitar under warm studio light")} className="h-full w-full object-cover grayscale-[40%]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,transparent_0%,rgba(10,10,10,0.85)_70%)]" />
            <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-6">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--paper)]">{t("Lưu trữ thông thường", "Ordinary retention")}</span>
              <span className="font-display text-6xl font-extrabold leading-none text-[var(--yellow)]">10<span className="text-2xl"> {t("ngày", "days")}</span></span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Card = ({ to, id, num, icon: Icon, title, desc, className = "", children }) => (
  <Link to={to} data-testid={`policy-card-${id}`}
    className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--ink-2)] p-7 transition-colors duration-500 hover:border-[var(--yellow)] md:p-9 ${className}`}>
    {children}
    <div className="relative flex items-start justify-between">
      <span className="font-mono text-xs text-[var(--muted)]">{num}</span>
      <span className="grid h-12 w-12 place-items-center rounded-full border border-[var(--line)] transition-all duration-500 group-hover:rotate-45 group-hover:bg-[var(--yellow)] group-hover:text-[var(--ink)]"><ArrowUpRight size={20} /></span>
    </div>
    <div className="relative mt-16">
      <Icon size={26} className="text-[var(--yellow)]" />
      <h3 className="font-display mt-4 text-3xl font-bold tracking-tight md:text-4xl">{title}</h3>
      <p className="mt-3 max-w-md text-[#d6d6cf]">{desc}</p>
    </div>
  </Link>
);

const Bento = () => {
  const { t } = useLang();
  return (
  <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32" data-testid="policy-bento">
    <Reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <h2 className="font-display max-w-2xl text-4xl font-extrabold leading-[1.02] tracking-tight md:text-6xl">{t("Ba bản nhạc. Một cam kết minh bạch.", "Three tracks. One promise of transparency.")}</h2>
      <p className="max-w-sm text-[var(--muted)]">{t("Mọi điều bạn cần biết về quyền riêng tư khi trò chuyện với Zini trên Messenger.", "Everything you need to know about privacy when chatting with Zini on Messenger.")}</p>
    </Reveal>
    <Reveal className="grid auto-rows-[minmax(260px,auto)] gap-4 md:grid-cols-6">
      <Card to="/chinh-sach-bao-mat" id="privacy" num="01" icon={ShieldCheck} title={t("Chính sách bảo mật", "Privacy Policy")}
        desc={t("Dữ liệu nào được thu thập, xử lý qua Messenger, Cloudflare Workers, Gemini và Google Sheets CRM ra sao.", "What data is collected and how it flows through Messenger, Cloudflare Workers, Gemini and Google Sheets CRM.")} className="md:col-span-4 md:row-span-2">
        <img src="/img/lesson.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-25 grayscale transition-all duration-700 group-hover:scale-105 group-hover:opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink-2)] via-[var(--ink-2)]/70 to-transparent" />
      </Card>
      <div className="flex flex-col justify-between rounded-3xl bg-[var(--yellow)] p-7 text-[var(--ink)] md:col-span-2 md:p-9" data-testid="retention-card">
        <Clock size={26} />
        <div>
          <p className="font-display text-8xl font-extrabold leading-none">10</p>
          <p className="mt-2 font-semibold">{t("ngày lưu trữ tối đa cho dữ liệu khách hàng thông thường.", "days maximum retention for ordinary customer data.")}</p>
        </div>
      </div>
      <div className="relative overflow-hidden rounded-3xl border border-[var(--line)] md:col-span-2">
        <img src="/img/cajon.jpg" alt={t("Nghệ sĩ chơi cajon", "Musician playing a cajon")} className="h-full min-h-[260px] w-full object-cover grayscale" />
        <span className="font-mono absolute bottom-5 left-5 rounded-full bg-[var(--ink)]/80 px-3 py-1.5 text-xs uppercase tracking-[0.2em] backdrop-blur">{t("Guitar · Cajon · Lớp học", "Guitar · Cajon · Lessons")}</span>
      </div>
      <Card to="/dieu-khoan-dich-vu" id="terms" num="02" icon={FileText} title={t("Điều khoản", "Terms")}
        desc={t("Phạm vi tư vấn, vai trò của trợ lý AI và xác nhận từ nhân viên.", "Scope of advice, the AI assistant's role and staff confirmation.")} className="md:col-span-3" />
      <Card to="/huong-dan-xoa-du-lieu" id="deletion" num="03" icon={Trash2} title={t("Xoá dữ liệu", "Data deletion")}
        desc={t("Gửi yêu cầu, xác minh, xoá khỏi Sheets/CRM và nhận xác nhận.", "Request, verify, delete from Sheets/CRM and receive confirmation.")} className="md:col-span-3" />
    </Reveal>
  </section>
  );
};

export default function Home() {
  const { t } = useLang();
  return (
    <div data-testid="home-page">
      <Seo title={t("Trung tâm chính sách", "Policy Center")} path="/" description={t("Chính sách bảo mật, điều khoản dịch vụ và hướng dẫn xoá dữ liệu của Zini Music Center và Zini AI Sales Assistant trên Messenger.", "Privacy policy, terms of service and data deletion instructions for Zini Music Center and Zini AI Sales Assistant on Messenger.")} />
      <Hero />
      <Marquee />
      <Bento />
      <Contact />
    </div>
  );
}
