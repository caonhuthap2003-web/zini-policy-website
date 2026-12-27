import { SITE } from "@/config/site";

export const STEPS = [
  { n: "01", t: "Gửi yêu cầu", d: `Nhắn "Yêu cầu xoá dữ liệu" cho Fanpage Zini trên Messenger, hoặc gửi email tới ${SITE.contactEmail}.` },
  { n: "02", t: "Xác minh", d: "Zini xác minh bạn là chủ dữ liệu: qua chính tài khoản Messenger đã trò chuyện, hoặc đối chiếu số điện thoại/thông tin bạn đã cung cấp." },
  { n: "03", t: "Xoá dữ liệu", d: "Xoá thông tin của bạn khỏi Google Sheets, CRM và các bản sao lưu do Zini quản lý." },
  { n: "04", t: "Xác nhận", d: "Zini thông báo kết quả cho bạn qua đúng kênh bạn đã gửi yêu cầu." },
];

export const TEMPLATE = `Yêu cầu xoá dữ liệu — Zini Music Center
Họ tên / tên Facebook: ...
Số điện thoại đã cung cấp cho Zini (nếu có): ...
Thời gian liên hệ gần nhất: ...
Tôi yêu cầu xoá toàn bộ dữ liệu cá nhân của tôi do Zini lưu giữ.`;

export const DELETION = [
  { id: "du-lieu-bi-xoa", title: "Dữ liệu sẽ được xoá", body: [
    { list: [
      "Thông tin liên hệ và nhu cầu của bạn trong <strong>Google Sheets / CRM</strong> của Zini.",
      "Bản ghi hội thoại và trạng thái xử lý do hệ thống của Zini lưu giữ.",
      "Các bản sao lưu liên quan do <strong>Zini trực tiếp quản lý</strong>.",
    ]},
  ]},
  { id: "xac-minh", title: "Quy trình xác minh", body: [
    "Để tránh việc người khác xoá hoặc truy cập dữ liệu của bạn, Zini chỉ thực hiện yêu cầu sau khi xác minh được danh tính chủ dữ liệu. Chúng tôi chỉ hỏi thông tin tối thiểu cần để đối chiếu và <strong>không bao giờ</strong> yêu cầu mật khẩu hay mã OTP.",
  ]},
  { id: "thoi-gian", title: "Thời gian xử lý", body: [
    "Zini xác nhận đã nhận yêu cầu trong vòng <strong>3 ngày làm việc</strong> và hoàn tất việc xoá trong thời gian sớm nhất, chậm nhất <strong>15 ngày</strong> kể từ khi xác minh thành công.",
    "Kể cả khi bạn không gửi yêu cầu, dữ liệu khách hàng thông thường vẫn được tự động xoá sau tối đa <strong>10 ngày</strong> theo Chính sách bảo mật.",
  ]},
  { id: "ngoai-le", title: "Trường hợp ngoại lệ", body: [
    { note: "Một số thông tin có thể được giữ lại khi pháp luật yêu cầu, ví dụ hoá đơn, chứng từ giao dịch, nghĩa vụ kế toán hoặc giải quyết khiếu nại. Phần dữ liệu này được giới hạn ở mức cần thiết và được xoá khi hết thời hạn luật định. Zini sẽ cho bạn biết nếu trường hợp này áp dụng." },
  ]},
  { id: "messenger", title: "Lịch sử trên Messenger", body: [
    "Tin nhắn hiển thị trong ứng dụng Messenger do Meta lưu giữ. Bạn có thể tự xoá cuộc trò chuyện trong Messenger; việc này không tự động xoá dữ liệu trên hệ thống của Zini, vì vậy vui lòng gửi yêu cầu theo các bước trên.",
  ]},
];
