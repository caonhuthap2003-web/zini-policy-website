const fs = require("fs");
const path = require("path");

const SITE = "https://zini-music-center.pages.dev";
const build = path.join(__dirname, "..", "build");
const base = fs.readFileSync(path.join(build, "index.html"), "utf8");

const ROUTES = [
  { p: "/chinh-sach-bao-mat", title: "Chính sách bảo mật | Zini Music Center", desc: "Cách Zini Music Center và Zini AI Sales Assistant thu thập, xử lý qua Messenger, Cloudflare Workers, Gemini, Google Sheets CRM và lưu trữ dữ liệu tối đa 10 ngày." },
  { p: "/dieu-khoan-dich-vu", title: "Điều khoản dịch vụ | Zini Music Center", desc: "Điều khoản sử dụng Zini AI Sales Assistant trên Messenger: tư vấn guitar, cajon, phụ kiện, lớp học nhạc và giới hạn của câu trả lời AI." },
  { p: "/huong-dan-xoa-du-lieu", title: "Hướng dẫn xoá dữ liệu | Zini Music Center", desc: "Cách yêu cầu Zini Music Center xoá dữ liệu khỏi Google Sheets, CRM và bản sao lưu do Zini quản lý: gửi yêu cầu, xác minh, xoá và xác nhận." },
];

const swap = (html, attr, key, val) =>
  html.replace(new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`), `$1${val}$2`);

ROUTES.forEach(({ p, title, desc }) => {
  let h = base.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`);
  h = swap(h, "name", "description", desc);
  h = swap(h, "property", "og:title", title);
  h = swap(h, "property", "og:description", desc);
  h = swap(h, "property", "og:url", SITE + p);
  h = h.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${SITE + p}$2`);
  const dir = path.join(build, p.slice(1));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h);
});
console.log("prerendered meta for", ROUTES.length, "routes");
