import { PolicyLayout } from "@/components/PolicyLayout";
import { TERMS } from "@/content/terms";
import { TERMS_EN } from "@/content/en/terms";
import { useLang } from "@/lib/i18n";

export default function Terms() {
  const { t } = useLang();
  return (
    <PolicyLayout
      testId="terms-page"
      seo={{ title: t("Điều khoản dịch vụ", "Terms of Service"), path: "/dieu-khoan-dich-vu", description: t("Điều khoản sử dụng Zini AI Sales Assistant trên Messenger: tư vấn guitar, cajon, phụ kiện, lớp học nhạc và giới hạn của câu trả lời AI.", "Terms for using Zini AI Sales Assistant on Messenger: advice on guitars, cajons, accessories, music lessons and limits of AI replies.") }}
      kicker={t("Bản nhạc 02 — Điều khoản", "Track 02 — Terms")}
      titleLines={t(["Điều khoản", "dịch vụ."], ["Terms of", "service."])}
      intro={t("Những nguyên tắc rõ ràng cho cuộc trò chuyện giữa bạn, trợ lý AI và đội ngũ Zini Music Center.", "Clear rules for conversations between you, the AI assistant and the Zini Music Center team.")}
      sections={t(TERMS, TERMS_EN)}
    />
  );
}
