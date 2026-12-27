import { SITE } from "@/config/site";

const E = `<strong>${SITE.contactEmail}</strong>`;

export const PRIVACY = [
  { id: "pham-vi", title: "Phạm vi áp dụng", body: [
    `Chính sách này giải thích cách <strong>Zini Music Center</strong> ("Zini", "chúng tôi") thu thập, sử dụng, lưu trữ và bảo vệ thông tin khi bạn trò chuyện với Fanpage của Zini và trợ lý <strong>${SITE.assistant}</strong> trên Meta Messenger.`,
    "Chính sách áp dụng cho hoạt động tư vấn và chăm sóc khách hàng về guitar, cajon, phụ kiện âm nhạc và các lớp học nhạc của Zini.",
  ]},
  { id: "du-lieu-thu-thap", title: "Thông tin chúng tôi thu thập", body: [
    "Chúng tôi chỉ thu thập thông tin cần thiết để trả lời và hỗ trợ bạn:",
    { list: [
      "<strong>Thông tin hồ sơ Messenger</strong> do Meta cung cấp, như tên hiển thị và mã định danh người dùng theo trang (PSID).",
      "<strong>Nội dung tin nhắn</strong> bạn gửi cho Fanpage, bao gồm câu hỏi về sản phẩm, lớp học, giá và lịch học.",
      "<strong>Thông tin bạn tự nguyện cung cấp</strong>, như số điện thoại, khu vực, nhu cầu mua hàng hoặc đăng ký học.",
      "<strong>Thông tin kỹ thuật tối thiểu</strong> như thời điểm gửi tin nhắn và trạng thái xử lý, phục vụ vận hành và chống lạm dụng.",
    ]},
    { note: "Zini <strong>không</strong> yêu cầu mật khẩu, mã OTP, số thẻ hay thông tin ngân hàng qua Messenger. Nếu có ai yêu cầu những thông tin này nhân danh Zini, vui lòng không cung cấp." },
  ]},
  { id: "muc-dich", title: "Mục đích sử dụng", body: [
    { list: [
      "Trả lời câu hỏi và tư vấn guitar, cajon, phụ kiện và lớp học nhạc.",
      "Ghi nhận nhu cầu, báo giá, sắp xếp lịch học hoặc lịch xem sản phẩm khi bạn yêu cầu.",
      "Chuyển cuộc trò chuyện cho nhân viên Zini khi cần hỗ trợ trực tiếp.",
      "Cải thiện chất lượng phản hồi và đảm bảo an toàn, bảo mật cho hệ thống.",
    ]},
    "Chúng tôi <strong>không bán</strong> thông tin cá nhân của bạn và không dùng thông tin đó cho mục đích không liên quan đến việc hỗ trợ bạn.",
  ]},
  { id: "xu-ly", title: "Cách dữ liệu được xử lý", body: [
    "Để vận hành trợ lý trên Messenger, dữ liệu được xử lý qua các dịch vụ sau:",
    { list: [
      "<strong>Meta Messenger</strong> — kênh nhận và gửi tin nhắn giữa bạn và Fanpage Zini. Meta xử lý dữ liệu theo chính sách riêng của Meta.",
      "<strong>Cloudflare Workers</strong> — tiếp nhận sự kiện tin nhắn từ Messenger và điều phối luồng xử lý giữa các dịch vụ.",
      "<strong>Gemini (Google)</strong> — mô hình AI dùng để hiểu câu hỏi và soạn câu trả lời gợi ý. Chỉ nội dung cần thiết cho cuộc trò chuyện được gửi tới Gemini.",
      "<strong>Google Sheets (CRM của Zini)</strong> — lưu thông tin liên hệ và nhu cầu của khách hàng để đội ngũ Zini theo dõi và hỗ trợ.",
    ]},
    "Quyền truy cập vào CRM và cấu hình hệ thống chỉ dành cho nhân sự được Zini uỷ quyền. Các khoá truy cập kỹ thuật được bảo vệ và không bao giờ được công khai.",
  ]},
  { id: "luu-tru", title: "Thời gian lưu trữ", body: [
    { note: "Dữ liệu khách hàng thông thường được lưu giữ tối đa <strong>10 ngày</strong> kể từ lần tương tác gần nhất, sau đó được xoá khỏi Google Sheets, CRM và các bản sao lưu do Zini quản lý." },
    "Trường hợp pháp luật yêu cầu lưu giữ lâu hơn (ví dụ chứng từ mua bán, hoá đơn, nghĩa vụ kế toán, giải quyết khiếu nại hoặc tranh chấp), Zini chỉ lưu giữ phần dữ liệu cần thiết, trong thời gian luật định, và bảo vệ phần dữ liệu đó một cách an toàn.",
    "Lịch sử tin nhắn hiển thị trong ứng dụng Messenger do Meta lưu giữ theo chính sách của Meta và cài đặt tài khoản của bạn.",
  ]},
  { id: "chia-se", title: "Chia sẻ thông tin", body: [
    "Zini chỉ chia sẻ thông tin với các nhà cung cấp dịch vụ nêu trên ở mức cần thiết để vận hành trợ lý, hoặc khi cơ quan nhà nước có thẩm quyền yêu cầu theo quy định pháp luật.",
  ]},
  { id: "quyen", title: "Quyền của bạn", body: [
    { list: [
      "Được biết dữ liệu nào về bạn đang được Zini lưu giữ.",
      "Yêu cầu chỉnh sửa thông tin không chính xác.",
      "Rút lại sự đồng ý và ngừng trò chuyện với trợ lý AI bất cứ lúc nào; yêu cầu gặp nhân viên thật.",
      `Yêu cầu xoá dữ liệu theo <a href="/huong-dan-xoa-du-lieu" class="text-[var(--yellow)] underline underline-offset-4">Hướng dẫn xoá dữ liệu</a>.`,
    ]},
  ]},
  { id: "bao-mat", title: "Bảo mật", body: [
    "Zini áp dụng các biện pháp hợp lý như giới hạn quyền truy cập, kết nối được mã hoá và lưu khoá bí mật tách biệt khỏi mã nguồn công khai. Không hệ thống nào an toàn tuyệt đối, nhưng chúng tôi sẽ xử lý và thông báo kịp thời nếu xảy ra sự cố ảnh hưởng đến dữ liệu của bạn.",
  ]},
  { id: "tre-em", title: "Người dùng dưới 16 tuổi", body: [
    "Với học viên nhỏ tuổi, chúng tôi khuyến khích cha mẹ hoặc người giám hộ là người trao đổi và cung cấp thông tin đăng ký lớp học.",
  ]},
  { id: "lien-he-chinh-sach", title: "Thay đổi & liên hệ", body: [
    "Chính sách có thể được cập nhật khi dịch vụ thay đổi. Ngày cập nhật mới nhất luôn hiển thị ở đầu trang.",
    `Mọi câu hỏi về dữ liệu khách hàng, vui lòng gửi về email chính thức: ${E}.`,
  ]},
];
