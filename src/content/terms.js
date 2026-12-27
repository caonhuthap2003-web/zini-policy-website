import { SITE } from "@/config/site";

export const TERMS = [
  { id: "chap-nhan", title: "Chấp nhận điều khoản", body: [
    `Khi nhắn tin cho Fanpage Zini Music Center và trò chuyện với <strong>${SITE.assistant}</strong>, bạn đồng ý với các điều khoản này và <a href="/chinh-sach-bao-mat" class="text-[var(--yellow)] underline underline-offset-4">Chính sách bảo mật</a>.`,
  ]},
  { id: "dich-vu", title: "Dịch vụ được cung cấp", body: [
    "Trợ lý hỗ trợ khách hàng qua Messenger với các nội dung:",
    { list: [
      "Tư vấn guitar, cajon và phụ kiện âm nhạc.",
      "Thông tin về các lớp học nhạc, lịch học và cách đăng ký.",
      "Ghi nhận yêu cầu để nhân viên Zini liên hệ lại.",
    ]},
  ]},
  { id: "ai", title: "Về trợ lý AI", body: [
    "Một phần câu trả lời được tạo tự động bởi trí tuệ nhân tạo (Gemini). Câu trả lời mang tính tham khảo và có thể chưa chính xác hoặc chưa cập nhật.",
    { note: "Giá bán, tình trạng hàng, khuyến mãi, học phí và lịch học chỉ có hiệu lực khi được <strong>nhân viên Zini xác nhận</strong>. Bạn luôn có thể yêu cầu nói chuyện với nhân viên thật." },
  ]},
  { id: "trach-nhiem", title: "Trách nhiệm của người dùng", body: [
    { list: [
      "Cung cấp thông tin trung thực khi đặt hàng hoặc đăng ký học.",
      "Không gửi nội dung vi phạm pháp luật, xúc phạm, spam hoặc cố tình khai thác, làm sai lệch hoạt động của trợ lý.",
      "Không gửi mật khẩu, mã OTP, thông tin thẻ hoặc dữ liệu nhạy cảm không cần thiết qua Messenger.",
    ]},
  ]},
  { id: "don-hang", title: "Đơn hàng & lớp học", body: [
    "Giao dịch mua bán, đặt cọc, đổi trả và bảo hành được thực hiện theo chính sách bán hàng do nhân viên Zini thông báo tại thời điểm giao dịch. Việc trò chuyện với trợ lý không tự động tạo thành hợp đồng mua bán.",
  ]},
  { id: "tu-choi", title: "Tạm ngừng hỗ trợ", body: [
    "Zini có thể tạm ngừng phản hồi tự động hoặc chuyển cuộc trò chuyện cho nhân viên khi phát hiện lạm dụng, nội dung không phù hợp, hoặc khi hệ thống cần bảo trì.",
  ]},
  { id: "gioi-han", title: "Giới hạn trách nhiệm", body: [
    "Trong phạm vi pháp luật cho phép, Zini không chịu trách nhiệm cho thiệt hại phát sinh từ việc chỉ dựa vào câu trả lời tự động chưa được nhân viên xác nhận, hoặc do gián đoạn từ dịch vụ bên thứ ba như Meta, Cloudflare hay Google.",
  ]},
  { id: "thay-doi", title: "Thay đổi & luật áp dụng", body: [
    "Zini có thể cập nhật điều khoản khi cần. Điều khoản được điều chỉnh theo pháp luật Việt Nam.",
    `Liên hệ: <strong>${SITE.contactEmail}</strong>.`,
  ]},
];
