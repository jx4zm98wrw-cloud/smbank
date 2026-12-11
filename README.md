# Ngân hàng đề Toán 3 — Kết nối tri thức, Học kỳ I

Ứng dụng web cho phụ huynh luyện Toán lớp 3 cùng con tại nhà: tạo đề từ ngân hàng 225 câu, làm bài online, chấm tự động, theo dõi tiến bộ và một chế độ game cho bé (linh vật, XP, xu, huy hiệu, bản đồ phiêu lưu).

Bản đang chạy là artifact trên Claude: <https://claude.ai/artifact/5w91nwJX38P2LfSGNqNRdv>

## Chạy thử

```bash
npm install        # chỉ cần cho phần in đề (thư viện docx)
npm run dev        # http://localhost:5173, tự build lại mỗi lần tải trang
npm test           # kiểm thử chấm bài, engine tạo đề, luật game
npm run build      # ra dist/: index.html + bank.json + img/
```

Chạy ngoài Claude, trang tự dùng `localStorage` của trình duyệt để lưu hồ sơ và bài làm (hiện dòng "chế độ dùng thử").

## Cấu trúc

| Thư mục | Nội dung |
|---|---|
| `src/index.html` | Toàn bộ giao diện: chế độ Phụ huynh (Tạo đề, Kết quả, Tiến bộ, Ngân hàng câu hỏi) và chế độ Bé |
| `src/lib/grade.js` | Chấm từng ô trả lời (số, dấu so sánh, dãy, tập hợp, chữ, Đúng/Sai) |
| `src/lib/engine.js` | Tạo đề: đề có sẵn, ngẫu nhiên theo tỉ lệ mức độ, ôn chủ đề yếu, làm lại câu sai |
| `src/lib/game.js` | Luật game: XP, cấp, xu, linh vật, huy hiệu, chuỗi ngày, sao vùng |
| `public/bank.json` | Ngân hàng câu hỏi đã build (đừng sửa tay, xem `content/`) |
| `content/` | Nguồn nội dung: 9 đề × 25 câu, tư duy giải, ô trả lời online, gắn chủ đề → `npm run bank` |
| `print/` | Sinh bộ đề Word để in → `npm run print` (ra `print/out/`) |
| `assets/img/` | Hình vẽ dùng chung cho app và bản in (`print/figs.py` vẽ lại bằng matplotlib) |
| `docs/pdf/` | Bộ đề PDF và sơ đồ chương trình Toán 3 đã xuất |

`grade.js`, `engine.js` và `game.js` vừa được ghép thẳng vào trang khi build vừa chạy được trong Node (`module.exports`) để kiểm thử.

## Phạm vi nội dung

Sách Kết nối tri thức với cuộc sống, Toán 3 tập một: chủ đề 1–6 (Bài 1–38). Căn cứ: Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT); bộ sách là sách giáo khoa thống nhất toàn quốc từ năm học 2026–2027 theo Quyết định 3588/QĐ-BGDĐT.
