# Day 26 - shadcn/ui Course Catalog

Repo: (https://github.com/Nghia-98/k22-day26-shadcn-course-catalog)

Demo: (https://k22-day26-shadcn-course-catalog.vercel.app)

Trang "Danh mục khóa học" dựng bằng shadcn/ui CLI (Vite + TypeScript),
dùng Button/Card/Input/Label: tìm kiếm theo tên, đăng ký 1 khóa học tại 1
thời điểm, tuỳ biến theme bằng CSS token thay vì sửa trực tiếp component.

## Cài đặt & chạy dự án

```bash
npm install
npm run dev      # chạy dev server
npm run build    # build production ra dist/
npm run preview  # xem thử bản build
```

## Cấu trúc chính

- `src/App.tsx`: `courses` (mảng cố định, module scope) + state
  `searchText`/`selectedCourseId`. Lọc theo tên không phân biệt hoa/thường
  qua `.filter()` trên state, không gọi API.
- `src/lib/format.ts`: `formatPrice()` — `price === 0` → "Miễn phí", còn
  lại `price.toLocaleString('vi-VN')` + "₫".
- `src/components/ui/{button,card,input,label}.tsx`: component do shadcn/ui
  CLI sinh, không chỉnh sửa trực tiếp.
- `src/index.css`: tuỳ biến theme qua CSS token (`--primary`) thay vì sửa
  thẳng từng `Button` — đổi 1 chỗ, áp dụng toàn bộ nơi dùng `Button`.

## Đăng ký khóa học

Chỉ 1 khóa học được chọn tại 1 thời điểm (`selectedCourseId`). Khi đang
chọn, `Button` đổi từ `variant="outline"` sang `variant="secondary"` (chữ
"Đăng ký" → "Đã đăng ký"), `Card` thêm `className="ring-2 ring-primary"`
để nhấn viền. Dòng trạng thái phía trên danh sách hiển thị tên khóa học
đang đăng ký, hoặc "Chưa chọn khóa học".
