# Zini Music Center — Policy Website

Vietnamese / English policy site for Zini Music Center and the Zini AI Sales Assistant:

- `/chinh-sach-bao-mat` — Chính sách bảo mật / Privacy Policy
- `/dieu-khoan-dich-vu` — Điều khoản dịch vụ / Terms of Service
- `/huong-dan-xoa-du-lieu` — Hướng dẫn xoá dữ liệu / Data Deletion Instructions

Static React (Create React App + CRACO). No backend or secrets required.

## Cloudflare Pages settings

| Setting | Value |
|---|---|
| Framework preset | Create React App |
| Build command | `yarn build` |
| Build output directory | `build` |
| Root directory | `/` |
| Node version | 20 (from `.nvmrc`, or set `NODE_VERSION=20`) |

- `yarn build` also runs `scripts/prerender-meta.js` (postbuild), which writes per-page
  HTML with SEO / Open Graph tags for `https://zini-music-center.pages.dev`.
- `public/_redirects` sends unknown routes to `index.html`.

## Edit content

- Contact email, Messenger, logo, site URL: `src/config/site.js`
- Vietnamese policy text: `src/content/*.js`
- English policy text: `src/content/en/*.js`

## Local development

```
yarn install
yarn start
```
