# Ghi chú cho Claude Code

Đọc README.md trước. Mọi giao diện, nội dung và ghi chú viết bằng tiếng Việt.

## Quy ước

- Không đặt dấu phẩy trước "và" hay "cho tới" ở cuối một chuỗi liệt kê.
- Chỉ sửa đúng phần được yêu cầu; giữ giải pháp đơn giản nhất.
- Trước khi hỏi chủ dự án chọn giữa các phương án, trình bày bảng so sánh theo cùng bộ tiêu chí.

## Luồng làm việc

- Sửa giao diện trong `src/index.html`; logic thuần trong `src/lib/`. Chạy `npm test` sau khi đụng vào `src/lib/`.
- Sửa câu hỏi trong `content/` rồi `npm run bank`. Không sửa tay `public/bank.json`.
- Trang là một file HTML tự chứa: CSS và JS nằm trong trang, chỉ tải thêm `bank.json` và `img/`. Không dùng CDN ngoài danh sách cho phép của artifact (xem dưới).

## Dữ liệu

- Câu trắc nghiệm: `{id,t:'mc',cd,rq,lv,q,img,o,k,td}`. Câu tự luận: `{id,t:'tl',cd,rq,lv,q,b,f,a,s,td,giai}`.
  `cd` chủ đề chính, `rq` chủ đề tối thiểu bé phải học rồi, `lv` mức 1–3, `td` tư duy giải, `f` các ô trả lời `[nhãn, đáp án (| nhiều cách), kiểu]`.
- Kiểu ô: `n` số, `s` dấu > < =, `seq` dãy có thứ tự, `set` tập không thứ tự, `t` chữ, `ds` Đúng/Sai. Điểm mỗi câu = 10/n; phụ huynh chỉnh được điểm câu tự luận.
- Lưu trữ: trong artifact dùng `window.claude.use('db')` (tài liệu `data/users/<uid>/main`, bộ sưu tập con `profiles`, `attempts`); ngoài artifact dùng `localStorage` (khoá `nhd3`, `nhd3-cur`, `nhd3-pid`).

## Luật game (`src/lib/game.js`)

- XP mỗi câu đúng theo mức {1:4, 2:6, 3:10}; câu đã từng đúng hoặc chế độ làm lại được một nửa.
- Thưởng: hoàn thành +20, điểm 10 +30, thử thách ngày +20 XP và +10 xu (một lần mỗi ngày). Xu = XP/10. Ngưỡng cấp need(L) = 60·L·(L−1).
- Linh vật là 12 con giáp (`src/lib/zodiac.js` vẽ SVG, 4 biểu cảm: normal, happy, cheer, think; mỗi con mang tên một nhà thông thái, kèm một câu nói có nguồn của người đó, ví dụ Chuột Einstein, Hổ Curie, Rắn Khổng Tử; chỉ dùng câu nói có nguồn đáng tin, không dùng câu bị gán nhầm). Con giáp của bé được tặng khi tạo hồ sơ (gợi ý theo năm sinh, `GM.chiOf`), 11 con còn lại đổi bằng xu (40–250, Rồng Ngọc 300). Bạn Cú là thầy giáo của ứng dụng, không bán.
- Hồ sơ cũ được `GM.migrate` chuyển một lần (`zv:1`): Mèo Mun → Mèo Tam Thể, Rồng Con → Rồng Ngọc, Rùa/Cáo/Gấu hoàn xu; bé chưa có con giáp nào thì chọn một con miễn phí khi vào Nhà của bé.
- 10 huy hiệu, chuỗi ngày, sao vùng ở 5/7/9 điểm.
- Không thưởng tốc độ. Giữ nguyên tắc này.

## Bố cục: bài học về cuộn trên iPhone

Ứng dụng Claude trên iPhone kéo khung cao bằng chiều cao trang báo lên và tự cuộn khung. Trình xem ngừng báo chiều cao (khung bị khoá ở lần đo đầu) nếu trang:
- có phần tử `position:fixed` phủ kín hoặc nằm ngoài đáy trang;
- có phần tử `absolute` thò xuống dưới đáy trang;
- có phần tử cao bằng khung mà tự cuộn bên trong;
- đổi chiều cao khi khung đổi kích thước (bản artifact v9 dùng `scrollbar-gutter:stable`; bản Vercel đã bỏ vì nó để lộ một dải màu ở mép phải).

Vì thế toàn bộ trang chạy theo dòng bình thường: chế độ Bé thay chỗ phần phụ huynh, hộp thoại và bảng thưởng là `absolute` trong trang, nội dung trong `<details>` đóng được `display:none`.

Ngoại lệ đã chốt (11/12/2026): bản chính chạy trên Vercel, nên trên điện thoại thanh tab dính ở đáy màn hình (`nav.tabs` `position:sticky;bottom:0`, đứng cuối `#parent` nhờ `order`, có đệm `env(safe-area-inset-bottom)`). Thanh này làm khung artifact trên iPhone bị khoá cuộn lại, cảnh chế độ Bé cũng phủ kín màn hình bằng `100svh`; vì vậy artifact dừng ở bản v9 và không publish bản mới lên artifact nữa trừ khi chủ dự án yêu cầu.

## Bài học về cuộn trên Safari iPhone (bản Vercel)

Không đặt `overflow` (kể cả `overflow-x:clip`) hay `position:relative` lên `html`/`body`. Safari iPhone coi trang như không có chỗ cuộn: kéo thì thấy nội dung nhưng thả ra lại bật về chỗ cũ. Chặn tràn ngang bằng `#parent,#kid{overflow-x:clip}`. Hộp thoại, bảng thưởng và pháo hoa trên bản Vercel dùng `position:fixed`. Thanh tab thì không dùng `position:fixed` (đã thử, Safari vẫn bật trang về): nó là con trực tiếp của `#parent` (cột flex, `min-height:100svh`), `sticky` ở đáy trên điện thoại và không có thanh cuộn bên trong.

## Publish lên artifact

Artifact slug `27f3a824-bb00-453c-8cb5-cd05e53d3e65`. Publish các file trong `dist/` (index.html, bank.json, img/*.png) với capabilities `{db:{}, user:{}}`.
Trang chỉ được tải script từ cdnjs.cloudflare.com, cdn.jsdelivr.net, unpkg.com; font từ Google Fonts; không gọi mạng ra ngoài; `window.print` và tải file bị chặn; hash chỉ dùng tên đơn (`#tao-de`, `#ket-qua`, `#tien-bo`, `#ngan-hang`, `#lam-bai`, `#nha-be`).

## Lộ trình đề xuất

Gói 1: hộp thẻ nhớ (ôn ngắt quãng), chẩn đoán lỗi sai theo từng phương án nhiễu, đấu Boss bảng cửu chương.
Gói 2: đồ dùng học toán ảo (chia kẹo, xoay kim đồng hồ, cân đĩa, thanh băng giấy), mở rộng Học kỳ II (Bài 45–81).
Khác: bảng nháp ngón tay, truyện phiêu lưu theo chương, khu vườn của bé, thử thách gia đình, thẻ tuần cho phụ huynh.
