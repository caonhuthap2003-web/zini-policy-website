import { PolicyLayout } from "@/components/PolicyLayout";
import { PRIVACY } from "@/content/privacy";
import { PRIVACY_EN } from "@/content/en/privacy";
import { useLang } from "@/lib/i18n";

export default function Privacy() {
  const { t } = useLang();
  return (
    <PolicyLayout
      testId="privacy-page"
      seo={{ title: t("Chính sách bảo mật", "Privacy Policy"), path: "/chinh-sach-bao-mat", description: t("Cách Zini Music Center và Zini AI Sales Assistant thu thập, xử lý qua Messenger, Cloudflare Workers, Gemini, Google Sheets CRM và lưu trữ dữ liệu tối đa 10 ngày.", "How Zini Music Center and Zini AI Sales Assistant collect and process data via Messenger, Cloudflare Workers, Gemini and Google Sheets CRM, with a 10-day retention period.") }}
      kicker={t("Bản nhạc 01 — Quyền riêng tư", "Track 01 — Privacy")}
      titleLines={t(["Chính sách", "bảo mật."], ["Privacy", "policy."])}
      intro={t("Chúng tôi giữ dữ liệu của bạn ở mức tối thiểu, đúng mục đích và không lâu hơn cần thiết — để mỗi cuộc trò chuyện về âm nhạc đều an tâm.", "We keep your data minimal, purposeful and no longer than necessary — so every conversation about music feels safe.")}
      sections={t(PRIVACY, PRIVACY_EN)}
    />
  );
}
