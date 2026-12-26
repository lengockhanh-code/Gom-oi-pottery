# Gốm Ơi — Website Gốm Thủ Công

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
