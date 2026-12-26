# Gốm Ơi — Website Gốm Thủ Công

Website Gốm Ơi – Nơi cảm xúc hóa hình. Khám phá gốm thủ công Việt, mua sắm sản phẩm và đặt lịch workshop làm gốm.

Website: [gom-oi-pottery.vercel.app](https://gom-oi-pottery.vercel.app)

## Cấu trúc thư mục chuẩn

```text
gom-thu-cong-web/
├── frontend/
│   ├── public/
│   │   └── assets/        # Hình ảnh, icon, tài nguyên tĩnh
│   ├── src/
│   │   ├── data/          # Dữ liệu sản phẩm, media
│   │   ├── scripts/       # Mã nguồn JavaScript (layout, pages)
│   │   └── styles/        # Mã nguồn CSS
│   └── *.html             # Các trang HTML (index, products, workshop, ...)
├── backend/               # Thư mục chờ cho API / Backend (Node.js, Python, ...)
├── vercel.json            # Cấu hình deploy Vercel (outputDirectory: frontend)
└── .gitignore
```

## Chạy local (Frontend)

```bash
python -m http.server 8080 -d frontend
```
Mở trình duyệt tại `http://localhost:8080`.

## Deploy

Vercel project: `gom-oi-pottery`.

Push lên nhánh `main` để Vercel tự động deploy bản production.
