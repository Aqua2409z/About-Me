# Anh Khoa — Portfolio

Portfolio của Anh Khoa, sinh viên năm 3 ngành Thiết kế Đồ họa / UI-UX.

## Stack

- Next.js 16 (App Router) + TypeScript
- GSAP 3 + Lenis smooth scroll
- Custom WebGL noise shader background
- Magnetic buttons + custom cursor
- Page transition curtain

## Phát triển cục bộ

```bash
npm install
npm run dev
```

Mở http://localhost:3000.

## Tên miền SEO

Đặt `SITE_URL` thành URL gốc HTTPS của portfolio trong môi trường build. Trên Vercel, ứng dụng có thể lấy `VERCEL_PROJECT_PRODUCTION_URL` nếu chưa đặt `SITE_URL`. Khi có tên miền, bản build tạo canonical, URL chia sẻ và `/sitemap.xml` cho trang chủ. Các mục Work, About và Contact là liên kết trong cùng một trang.

## Build production

```bash
npm run build
npm run start
```

<!-- Built together with @Aquaz24 -->
