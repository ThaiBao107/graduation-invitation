# Thiệp mời lễ tốt nghiệp

Trang bìa "Mở cuộn bằng" → bấm → trang thiệp dài tự cuộn xuống.

```
thiep-tot-nghiep/
├── index.html            # TRANG BÌA (cuộn bằng + nút "Mở cuộn bằng")
├── thiep.html            # TRANG THIỆP (trang dài, tự cuộn khi đến từ bìa)
├── css/
│   ├── base.css          # màu, font, thẻ viền kép, nút, tiêu đề mục
│   ├── sections.css      # style các mục của trang thiệp + nút tự cuộn
│   └── cover.css         # style trang bìa + hiệu ứng tháo lụa
├── js/
│   ├── config.js         # ★ sửa nội dung thiệp ở đây (dùng chung 2 trang)
│   ├── cover.js          # trang bìa: đổ dữ liệu, bấm mở, chuyển trang
│   ├── music.js          # nhạc nền dùng chung 2 trang
│   ├── render.js         # trang thiệp: đổ dữ liệu ra HTML
│   └── features.js       # đếm ngược, lịch, tự cuộn, phúc đáp, lưu bút, xem ảnh
└── assets/
    ├── favicon.svg
    ├── images/           # main.jpg (ảnh chính), g1.jpg … (ảnh khoảnh khắc)
    └── music/            # nhac-nen.mp3 (nhạc nền)
```

- Nút tròn góc phải trang thiệp là nút nhạc; bấm "Mở cuộn bằng" sẽ bật nhạc, trang thiệp tự cuộn xuống.
- Chạy: mở `index.html` trong thư mục đã giải nén, hoặc `npx serve .`
- Link riêng từng khách: `index.html?to=Chị Lan` (tên được giữ khi sang trang thiệp)
- Muốn mở thẳng trang thiệp và tự cuộn: `thiep.html?auto=1`
- Phúc đáp/lưu bút mặc định chỉ lưu trên trình duyệt người gửi; điền `rsvp.endpoint` trong config.js để nhận dữ liệu thật.
