# AGENTS.md

## Tổng quan

Website portfolio cá nhân của **Khắc Cường (NKCuong)**, Software Engineer tại TP. Hồ Chí Minh. Trang web giới thiệu bản thân, kỹ năng, dịch vụ, dự án và cho phép liên hệ.

Nội dung hiển thị trên web viết bằng **tiếng Anh**.

## Công nghệ

- Next.js (App Router), React, TypeScript
- Tailwind CSS, shadcn/ui (`components/ui`)
- Framer Motion (animation)
- 3D: component `Lanyard`, dùng `meshline`
- Swiper (slider dự án), react-icons
- Font: JetBrains Mono (`next/font/google`)

## Cấu trúc chính

| Đường dẫn               | Nội dung                                                  |
| ----------------------- | --------------------------------------------------------- |
| `app/layout.tsx`        | Layout gốc: `Header`, `StairTransition`, `PageTransition` |
| `app/page.tsx`          | Trang chủ: giới thiệu, tải CV, mạng xã hội, Lanyard       |
| `app/resume/page.tsx`   | Tabs: Experience, Education, Skills, About me             |
| `app/services/page.tsx` | Dịch vụ: Web Development, UI/UX                           |
| `app/work/page.tsx`     | Dự án (Swiper)                                            |
| `app/contact/page.tsx`  | Form liên hệ gửi qua getform.io                           |
| `app/globals.css`       | Style chung: `.h1`, `.h2`, `.h3`, `.text-outline`         |
| `app/global.d.ts`       | Khai báo type cho `.glb`, `.png`, `meshline`              |
| `components/`           | Component dùng chung                                      |
| `public/assets/`        | Ảnh dự án, icon, file CV                                  |

Dữ liệu (dự án, kỹ năng, dịch vụ, thông tin cá nhân) đang khai báo trực tiếp ở đầu mỗi file `page.tsx`.

## Lệnh thường dùng

Đây là các lệnh mặc định của Next.js, cần đối chiếu với `package.json`.

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Quy ước

- Dùng giao diện tối. Màu nhấn là `accent` (`#00ff99`), nền thẻ là `#232329` hoặc `#27272C`.
- Ưu tiên class Tailwind và component shadcn/ui có sẵn.
- Chỉ thêm `"use client"` khi component cần state, event hoặc API trình duyệt.
- Thiết kế responsive, dùng breakpoint `xl` cho bố cục desktop.
- Không thêm thư viện mới nếu chưa cần thiết.

## Định hướng redesign (chưa triển khai)

- Thêm Three.js, GSAP (`ScrollTrigger`, `SplitText`) và Lenis để tăng tính sáng tạo.
- Giữ tông tối, màu xanh neon và Lanyard 3D.
- Không để GSAP và Framer Motion cùng điều khiển một phần tử.
- Tải component 3D phía client, giới hạn `dpr`, giảm hiệu ứng trên mobile.
- Tôn trọng `prefers-reduced-motion`.

## Vấn đề đã biết

- Tab Experience chưa có danh sách kinh nghiệm cụ thể.
- Trang Work: tên "ChapApp" sai chính tả, nút Live của dự án 2 và 3 trỏ về GitHub.
- Trang Services: các link đang là `href="#"`.
- Form liên hệ: `type` của input chưa đúng, chưa có `required`.
- Metadata `description` vẫn là nội dung mặc định.
