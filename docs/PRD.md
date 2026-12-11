# PRD — Làng Toán (MVP)

Trạng thái: bản nháp chờ chủ dự án duyệt · 11/12/2026

## 1. Mục tiêu

Biến smbank thành ứng dụng học toán mỗi ngày cho bé, cách làm giống Duolingo nhưng có bản sắc Việt: con đường bài học rõ ràng, mỗi bài 3–5 phút, luyện tập không giới hạn, tạo thói quen hằng ngày. Bám sách Kết nối tri thức, bắt đầu từ lớp 3.

Ba quyết định đã chốt:

| Hạng mục | Lựa chọn |
|---|---|
| Bản sắc | **Làng Toán** là thế giới bé xây dựng; **vở ô li** là cách làm bài đặt tính; đề bài lấy chất liệu đời sống Việt |
| Nguồn câu hỏi | **Khuôn sinh câu tự động** cho kỹ năng tính toán; giữ **câu viết tay** cho toán có lời văn |
| Nền tảng | **React + Vite + TypeScript**, cài như ứng dụng (PWA), dữ liệu trên **Supabase**, chạy trên Vercel |

Nguyên tắc không đổi:
- Sai không bị phạt. Không có "trái tim" bị trừ; câu sai thành **hạt giống** để ôn lại.
- Không thưởng tốc độ, không đồng hồ đếm ngược trong bài học.
- Không bảng xếp hạng công khai, không thủ thuật giữ chân.
- Phụ huynh nhìn thấy mọi thứ bé làm.

## 2. Đối tượng và tình huống dùng

- **Bé lớp 3** (7–9 tuổi): mở ứng dụng trên điện thoại hoặc iPad của bố mẹ, học 1–3 bài mỗi ngày, tự làm được không cần người lớn ngồi cạnh.
- **Phụ huynh**: tạo tài khoản, thêm hồ sơ cho từng bé, đặt mục tiêu ngày, xem bé học gì, yếu chỗ nào.

## 3. Phạm vi MVP

### Có trong MVP

1. Tài khoản phụ huynh (đăng nhập bằng email, link một lần) và nhiều hồ sơ bé trong một gia đình. Bé chọn hồ sơ bằng ảnh linh vật, không cần mật khẩu.
2. Con đường học cho **Chủ đề 1 và Chủ đề 2** (Bài 1–15), mục 4.
3. Bài học 3–5 phút, 10 câu, trộn câu mới và câu ôn (mục 5).
4. Khoảng **20 khuôn sinh câu** (mục 6), có kiểm thử tự động.
5. **Vở ô li** cho đặt tính cộng, trừ số có ba chữ số: bé điền từng chữ số vào ô lưới, có ô nhớ; Bạn Cú chấm bằng bút đỏ.
6. **Ôn lặp ngắt quãng** (hạt giống) theo hộp Leitner.
7. **Mục tiêu ngày và chuỗi ngày**, có "ngày nghỉ" tích luỹ để chuỗi không gãy vì một ngày ốm.
8. **Làng Toán** với 2 công trình (mỗi chủ đề một công trình), mỗi công trình 3 giai đoạn xây.
9. **Hệ thống linh vật giữ nguyên và là trung tâm của ứng dụng** (mục 8a), cùng XP, xu và huy hiệu chuyển từ bản hiện tại (`game.js`).
10. Khu phụ huynh có khoá (giữ ngón tay 2 giây hoặc phép tính người lớn): tổng quan tuần, kỹ năng yếu, đổi mục tiêu ngày.
11. Cài lên màn hình chính, mở được khi mạng yếu; dữ liệu đồng bộ khi có mạng.

### Chưa làm trong MVP

Chủ đề 3–16, lớp khác, thông báo đẩy, nhiệm vụ ngày/tuần, thử thách gia đình, nhận dạng chữ viết tay, giọng đọc, AI giải thích lỗi. Bản hiện tại (tạo đề, chấm, in) vẫn chạy song song trong lúc chuyển (mục 10).

## 4. Con đường học (Chủ đề 1–2)

Cấu trúc: **Chủ đề → Kỹ năng → 3 cấp độ**. Mỗi cấp độ là 2–4 bài học. Kỹ năng gắn với bài trong sách để phụ huynh đối chiếu với lớp.

| Chủ đề | Kỹ năng | Bài SGK | Khuôn chính |
|---|---|---|---|
| 1. Ôn tập và bổ sung | Số đến 1000: đọc, viết, cấu tạo, so sánh | Bài 1 | G01–G04 |
| | Cộng, trừ trong phạm vi 1000 (nhẩm và đặt tính) | Bài 2 | G05–G07 |
| | Tìm thành phần trong phép cộng, phép trừ | Bài 3 | G08 |
| | Bảng nhân 2, 5 và bảng chia 2, 5 | Bài 4 | G09–G11 |
| | Bảng nhân 3, bảng chia 3 | Bài 5 | G09–G11 |
| | Bảng nhân 4, bảng chia 4 | Bài 6 | G09–G11 |
| | Hình học và đo lường (ôn) | Bài 7 | câu viết tay |
| | Ôn chủ đề 1 | Bài 8 | trộn + câu có lời văn |
| 2. Bảng nhân, bảng chia | Bảng nhân 6, bảng chia 6 | Bài 9 | G09–G13 |
| | Bảng nhân 7, bảng chia 7 | Bài 10 | G09–G13 |
| | Bảng nhân 8, bảng chia 8 | Bài 11 | G09–G13 |
| | Bảng nhân 9, bảng chia 9 | Bài 12 | G09–G13 |
| | Tìm thành phần trong phép nhân, phép chia | Bài 13 | G14 |
| | Một phần mấy | Bài 14 | G15–G16 |
| | Ôn chủ đề 2 | Bài 15 | trộn + G17–G20 |

Cấp độ: **1 Làm quen** (trắc nghiệm, số nhỏ) → **2 Thành thạo** (nhập đáp án, đủ phạm vi) → **3 Vững vàng** (trộn dạng, có lời văn). Kỹ năng sau mở khi kỹ năng trước xong cấp 1; bé được nhảy cóc bằng một bài kiểm tra ngắn.

## 5. Bài học

- 10 câu: khoảng 7 câu của kỹ năng đang học và 3 câu ôn đến hạn (ưu tiên hạt giống).
- Dạng câu trong MVP: chọn đáp án, nhập số (bàn phím số to trong ứng dụng), điền dấu > < =, sắp xếp dãy số, vở ô li.
- Sai một câu: Bạn Cú gợi ý theo đúng kiểu lỗi (mục 6), bé thử lại một lần. Vẫn sai thì Cú chỉ cách làm, câu thành hạt giống và quay lại cuối bài.
- Kết thúc: XP, sao (1–3 theo số câu đúng lần đầu), tiến độ xây công trình trong làng.
- Độ khó tự chỉnh trong cấp độ: đúng liên tiếp thì khuôn tăng phạm vi số; sai thì lùi một bậc.

## 6. Khuôn sinh câu

Mỗi khuôn là một hàm thuần trong `src/lib/gen/`, nhận `(level, rng)` và trả về câu hỏi có sẵn đáp án, các phương án nhiễu gắn **kiểu lỗi**, gợi ý và lời giải.

```ts
type Item = {
  gen: string; skill: string; level: 1|2|3; seed: number;
  kind: 'mc'|'num'|'cmp'|'seq'|'column';
  prompt: string; answer: string|number|string[];
  choices?: { v: string|number; err?: ErrCode }[];
  hint: string; solution: string;
};
```

| Mã | Khuôn | Kiểu lỗi được gắn vào phương án nhiễu |
|---|---|---|
| G01 | Đọc, viết số có ba chữ số | đọc nhầm hàng, thiếu "linh" |
| G02 | Cấu tạo số (trăm, chục, đơn vị) | đổi chỗ hàng |
| G03 | So sánh hai số | so từ hàng đơn vị |
| G04 | Sắp xếp dãy số | sắp ngược chiều |
| G05 | Cộng, trừ nhẩm tròn chục, tròn trăm | quên số 0 |
| G06 | Đặt tính cộng có nhớ (vở ô li) | quên nhớ, nhớ sai hàng |
| G07 | Đặt tính trừ có nhớ (vở ô li) | lấy số lớn trừ số bé ở mỗi hàng |
| G08 | Tìm số hạng, số bị trừ, số trừ | dùng sai phép ngược |
| G09 | Nhân trong bảng | lệch một nhóm (±n) |
| G10 | Chia trong bảng | nhầm với phép nhân |
| G11 | Nhân, chia có lời văn ngắn (chất liệu đời sống Việt) | chọn sai phép tính |
| G12 | Điền số còn thiếu trong dãy đếm thêm | bước nhảy sai |
| G13 | So sánh biểu thức nhân, chia | tính sai một vế |
| G14 | Tìm thừa số, số bị chia, số chia | dùng sai phép ngược |
| G15 | Một phần mấy của hình (SVG sinh tự động) | đếm phần tô màu thành mẫu số |
| G16 | Một phần mấy của một số | nhân thay vì chia |
| G17 | Gấp lên, giảm đi một số lần | nhầm với thêm, bớt |
| G18 | Biểu thức hai phép tính | tính từ trái sang phải sai thứ tự |
| G19 | Bài toán hai bước ngắn | chỉ làm một bước |
| G20 | Tiền Việt Nam: mua hàng ở chợ | quên đổi đơn vị nghìn |

Kiểm thử bắt buộc cho mỗi khuôn: sinh 10 000 câu với seed cố định; đáp án đúng bằng tính lại độc lập; phương án nhiễu khác đáp án và không trùng nhau; số nằm trong phạm vi của cấp độ; không ra phép chia có dư ở Chủ đề 1–2.

Chất liệu đời sống Việt cho lời văn: chợ, tiền nghìn đồng, bánh chưng, đèn lồng Trung thu, ruộng lúa, đội múa lân, xe buýt trường. Tên nhân vật lấy từ danh sách tên Việt phổ biến.

## 7. Ôn lặp và chuỗi ngày

- Mỗi cặp (bé, khuôn, dạng con) là một thẻ trong 5 hộp: ôn sau 1, 2, 4, 7, 14 ngày. Đúng thì lên hộp, sai thì về hộp 1 và thành hạt giống.
- Mục tiêu ngày phụ huynh chọn: 1, 2 hoặc 3 bài. Đạt mục tiêu thì chuỗi ngày tăng.
- Cứ 7 ngày liên tiếp được 1 ngày nghỉ (giữ tối đa 2). Hôm không học, ngày nghỉ tự dùng để giữ chuỗi.
- Ngày tính theo giờ Việt Nam (UTC+7).

## 8. Làng Toán

- Chủ đề 1 xây **Chợ làng**; Chủ đề 2 xây **Đình làng**. Mỗi công trình có 3 giai đoạn: móng → khung → hoàn thiện, ứng với 1/3, 2/3 và toàn bộ kỹ năng của chủ đề đạt cấp 1.
- Xong cấp 3 của cả chủ đề: công trình có cờ và dân làng (linh vật) đến chơi.
- Hình làng vẽ bằng SVG khối đơn giản trong MVP, tách thành thành phần để làm đẹp dần.
- Xu dùng để mua linh vật và đồ trang trí làng (cây, đèn lồng, ao cá).

## 8a. Linh vật

Linh vật là phần bé thích nhất ở bản hiện tại, nên giữ nguyên và đưa lên làm trung tâm của Làng Toán.

Đã chốt (11/12/2026): linh vật là **12 con giáp** (`src/lib/zodiac.js`, xem `docs/design/Con_giap_thong_thai.png`), mỗi con mang tên một nhà thông thái (Chuột Einstein, Trâu Edison, Hổ Curie, Mèo Katherine, Rồng Gauss, Rắn Khổng Tử, Ngựa Newton, Dê Euclid, Khỉ Archimedes, Gà Pasteur, Chó Keller, Heo Hawking) và lời giới thiệu là một câu nói của người đó, cùng 4 biểu cảm (thường, vui, cổ vũ, suy nghĩ). Con giáp của bé được tặng (gợi ý theo năm sinh), các con khác đổi bằng xu. Bạn Cú là thầy giáo của ứng dụng.

Giữ nguyên từ bản hiện tại:
- Cửa hàng linh vật, chọn bạn đồng hành, bảng thưởng "Chào bạn mới!" khi mua.
- Linh vật đi cùng bé trong mọi bài học: đứng cạnh câu hỏi, nói câu cổ vũ, reo lên khi bé làm đúng.

Thêm trong MVP:
- Mỗi linh vật có **tính cách và câu nói riêng** (ví dụ Trâu Edison chăm chỉ, Rồng Gauss mê số lớn). Câu gợi ý khi bé sai vẫn theo kiểu lỗi ở mục 6, nhưng nói bằng giọng của linh vật đang đi cùng.
- Linh vật đã có **sống trong làng**: đứng ở công trình bé vừa xây, bấm vào thì nói chuyện.
- Linh vật xuất hiện ở màn chọn hồ sơ, màn kết thúc bài và khi giữ được chuỗi ngày.

Để sau MVP: linh vật lớn lên theo cấp của bé, trang phục và phụ kiện mua bằng xu, linh vật mới mở khi xong một chủ đề.

## 9. Dữ liệu (Supabase)

Bật Row Level Security cho mọi bảng: phụ huynh chỉ đọc, ghi dữ liệu của gia đình mình.

| Bảng | Cột chính |
|---|---|
| `families` | `id`, `owner` (auth.uid), `created_at` |
| `children` | `id`, `family_id`, `name`, `buddy`, `grade`, `daily_goal`, `created_at` |
| `skill_progress` | `child_id`, `skill`, `level`, `lessons_done`, `stars`, `updated_at` |
| `lesson_runs` | `id`, `child_id`, `skill`, `level`, `started_at`, `ended_at`, `correct_first`, `xp` |
| `item_results` | `run_id`, `gen`, `seed`, `kind`, `ok_first`, `err`, `ms` (chỉ để thống kê, không dùng để thưởng) |
| `review_cards` | `child_id`, `card_key`, `box`, `due_on`, `last_err` |
| `child_stats` | `child_id`, `xp`, `coins`, `streak`, `best_streak`, `rest_days`, `last_goal_day`, `buddies`, `badges`, `decor` |

Ghi trước vào IndexedDB trên máy, đồng bộ lên Supabase khi có mạng; xung đột thì lấy bản ghi mới hơn theo `updated_at`.

Không thu thập thông tin cá nhân của bé ngoài tên gọi ở nhà.

## 10. Kiến trúc và chuyển đổi

- Thư mục mới `app/` (React + Vite + TS). Mã thuần (`grade`, `game`, khuôn sinh câu) nằm ở `src/lib/`, viết lại sang TypeScript, có kiểm thử bằng Vitest.
- Bản hiện tại chuyển vào `legacy/` và vẫn build ra đường dẫn `/co-ban/` trên Vercel cho tới khi ứng dụng mới thay thế được phần tạo đề và in.
- 225 câu hiện có trở thành kho câu có lời văn và câu ôn chủ đề; gắn lại theo kỹ năng ở mục 4.
- PWA: manifest, service worker đệm trang và `bank.json`; biểu tượng Bạn Cú.

## 11. Các mốc

| Mốc | Nội dung | Cách kiểm |
|---|---|---|
| M0 | Khung Vite + PWA, chuyển `legacy/`, Supabase (bảng, RLS), đăng nhập phụ huynh | Deploy Vercel; RLS chặn đọc chéo gia đình (kiểm bằng SQL) |
| M1 | 20 khuôn sinh câu + kiểm thử; dữ liệu con đường học | 10 000 câu/khuôn qua kiểm thử |
| M2 | Màn bài học (5 dạng câu, vở ô li) có linh vật đi cùng, gợi ý theo kiểu lỗi, kết thúc bài; chuyển 12 con giáp, cửa hàng và hình vẽ sang ứng dụng mới | Chơi hết một kỹ năng trên Safari iPhone và Chrome |
| M3 | Con đường học, ôn lặp, mục tiêu ngày, chuỗi ngày, ngày nghỉ | Mô phỏng 30 ngày bằng kiểm thử (đổi đồng hồ) |
| M4 | Làng Toán, khu phụ huynh, tính cách và câu nói của từng linh vật, linh vật sống trong làng | Thử với một bé thật trong một tuần |

## 12. Thước đo thành công

- Bé tự mở ứng dụng ít nhất 5 ngày/tuần trong 3 tuần đầu.
- Một bài học xong trong 5 phút hoặc ít hơn (trung vị).
- Tỉ lệ đúng lần đầu ở câu ôn tăng qua từng tuần.
- Phụ huynh trả lời được "tuần này con yếu ở đâu" trong 10 giây ở khu phụ huynh.

## 13. Câu hỏi còn mở

1. Tên ứng dụng: giữ "Làng Toán" hay đặt tên khác?
2. Supabase: tạo dự án mới riêng cho ứng dụng này?
3. Có cần bản dùng không đăng nhập (lưu trên máy) để bé thử trước khi bố mẹ tạo tài khoản?
