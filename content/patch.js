// Sửa các câu vượt tiến độ SGK sau khi đối chiếu mục lục KNTT
const D=require('./data.js'),TD=require('./tuduy.js');
const SG1='Lời giải và phép tính đúng: 0,3 điểm; đáp số: 0,1 điểm.',S2='Mỗi ý đúng: 0,2 điểm.',S4='Mỗi ý đúng: 0,1 điểm.';
const g=n=>D.find(d=>d.no===n);
const FIX=[]; // [đề, câu, lý do]
function mc(n,i,obj,td,why){g(n).mc[i-1]=obj;TD[n][i-1]=td;FIX.push([n,i,why])}
function tl(n,i,obj,td,why){g(n).tl[i-16]=obj;TD[n][i-1]=td;FIX.push([n,i,why])}
const HB='Bài toán hai bước tính (Bài 28, Chủ đề 4)',CD='Phép chia có dư (Bài 25, Chủ đề 4)',N3='Nhân số có ba chữ số (Bài 36, Chủ đề 6)';
// Đề 1
mc(1,15,{q:'Số lớn nhất có ba chữ số khác nhau là:',o:['A. 999','B. 987','C. 998','D. 789'],k:'B',lv:3},'Chọn chữ số lớn nhất cho hàng trăm (9), lớn thứ hai cho hàng chục (8), tiếp theo cho hàng đơn vị (7) → 987. Bẫy: 999 và 998 có chữ số lặp lại.',HB);
tl(1,23,{q:'Buổi sáng cửa hàng bán được 345 kg gạo, buổi chiều bán được ít hơn buổi sáng 128 kg. Hỏi buổi chiều cửa hàng bán được bao nhiêu ki-lô-gam gạo?',b:[['giai',3]],a:['Buổi chiều cửa hàng bán được số gạo là:  345 − 128 = 217 (kg)','Đáp số: 217 kg gạo.'],s:SG1,lv:3},'“Ít hơn” → phép trừ: lấy số gạo buổi sáng trừ phần ít hơn. Trừ có mượn ở hàng đơn vị. Bẫy: cộng 345 + 128 vì thấy chữ “bán được”.',HB);
tl(1,24,{q:'Lan nghĩ ra một số. Lấy số đó cộng với 256 thì được 500. Hỏi Lan đã nghĩ ra số nào?',b:[['giai',3]],a:['Số Lan nghĩ ra là:  500 − 256 = 244','Đáp số: 244.'],s:SG1,lv:3},'Đây là bài tìm số hạng chưa biết: ? + 256 = 500 → lấy tổng trừ số hạng đã biết. Thử lại: 244 + 256 = 500.',HB);
// Đề 2
mc(2,7,{q:'Một phần tư của 20 là:',o:['5','4','16','24'],lv:1},'Một phần tư → chia 4: 20 : 4 = 5.',CD);
mc(2,11,{q:'Số thích hợp thay cho dấu ? trong phép tính 56 : ? = 7 là:',o:['8','7','9','49'],lv:2},'Tìm số chia: lấy số bị chia chia cho thương: 56 : 7 = 8. Thử lại: 56 : 8 = 7. Bẫy: 49 là lấy 56 − 7.',CD);
mc(2,14,{q:'Mỗi tuần lễ có 7 ngày. 63 ngày là bao nhiêu tuần lễ?',o:['9 tuần lễ','8 tuần lễ','7 tuần lễ','56 tuần lễ'],lv:3},'Biết tổng số ngày và số ngày của mỗi tuần, tìm số tuần → chia: 63 : 7 = 9. Bẫy: 56 là lấy 63 − 7.',HB);
mc(2,15,{q:'Cô giáo chia đều 48 quyển vở, mỗi bạn được 6 quyển. Số bạn được nhận vở là:',o:['8 bạn','6 bạn','42 bạn','54 bạn'],lv:3},'Biết tổng số vở và số vở mỗi bạn, tìm số bạn → chia: 48 : 6 = 8. Bẫy: 42 và 54 là lấy trừ, cộng.',CD);
tl(2,21,{q:'Viết số thích hợp vào chỗ chấm:',b:[['two','a) Một phần sáu của 42 là: ……','b) Một phần chín của 72 là: ……']],a:['a) 7;  b) 8.'],s:S2,lv:2},'Một phần sáu → chia 6: 42 : 6 = 7. Một phần chín → chia 9: 72 : 9 = 8.',CD);
tl(2,23,{q:'Một cửa hàng có 6 thùng nước, mỗi thùng có 9 chai. Hỏi cửa hàng có tất cả bao nhiêu chai nước?',b:[['giai',3]],a:['Cửa hàng có tất cả số chai nước là:  9 × 6 = 54 (chai)','Đáp số: 54 chai nước.'],s:SG1,lv:3},'“Mỗi thùng 9 chai, có 6 thùng” → 6 lần 9 chai → phép nhân 9 × 6.',HB);
tl(2,24,{q:'Lớp 3A có 32 học sinh, trong đó một phần tư số học sinh được khen thưởng. Hỏi lớp 3A có bao nhiêu học sinh được khen thưởng?',b:[['giai',3]],a:['Số học sinh được khen thưởng là:  32 : 4 = 8 (học sinh)','Đáp số: 8 học sinh.'],s:SG1,lv:3},'“Một phần tư số học sinh” → chia 32 thành 4 phần bằng nhau, lấy một phần: 32 : 4 = 8.',HB);
tl(2,25,{q:'Hôm nay là thứ Hai, ngày 3. Hỏi thứ Hai tuần sau là ngày bao nhiêu?',b:[['giai',3]],a:['Thứ Hai tuần sau là ngày:  3 + 7 = 10','Đáp số: ngày 10.'],s:SG1,lv:3},'Hai ngày thứ Hai liên tiếp cách nhau 1 tuần lễ = 7 ngày → cộng thêm 7.',HB);
// Đề 5
mc(5,14,{q:'Mỗi quả trứng cân nặng 50 g. 6 quả trứng như thế cân nặng:',o:['300 g','56 g','3 kg','250 g'],lv:3},'6 quả, mỗi quả 50 g → nhân: 50 × 6 = 300 g. Bẫy: 56 g là cộng 50 + 6.',N3);
{const t=g(5).tl[2];t.b=[['two','45 mm + 28 mm = ……','650 g − 240 g = ……'],['two','24 ml × 3 = ……','96 g : 3 = ……']];t.a=['73 mm;  410 g;  72 ml;  32 g.'];FIX.push([5,18,N3]);}
tl(5,23,{q:'Một bình có 1 l nước. Mai rót ra cốc thứ nhất 250 ml và cốc thứ hai 300 ml. Hỏi trong bình còn lại bao nhiêu mi-li-lít nước?',b:[['giai',5]],a:['Đổi: 1 l = 1000 ml','Số nước đã rót ra là:  250 + 300 = 550 (ml)','Số nước còn lại là:  1000 − 550 = 450 (ml)','Đáp số: 450 ml.'],s:'Đổi đơn vị đúng: 0,1 điểm; mỗi bước tính đúng: 0,1 điểm; đáp số: 0,1 điểm.',lv:3},'Đổi 1 l = 1000 ml trước; tìm tổng số nước đã rót (cộng), rồi tìm phần còn lại (trừ).',N3);
tl(5,24,{q:'Một sợi dây dài 1 m. Bác thợ cắt đi hai đoạn dài 350 mm và 250 mm. Hỏi sợi dây còn lại dài bao nhiêu mi-li-mét?',b:[['giai',5]],a:['Đổi: 1 m = 1000 mm','Hai đoạn đã cắt dài là:  350 + 250 = 600 (mm)','Sợi dây còn lại dài là:  1000 − 600 = 400 (mm)','Đáp số: 400 mm.'],s:'Đổi đơn vị đúng: 0,1 điểm; mỗi bước tính đúng: 0,1 điểm; đáp số: 0,1 điểm.',lv:3},'Đổi 1 m = 1000 mm trước; cộng hai đoạn đã cắt; còn lại → trừ.',N3);
tl(5,25,{q:'Quả táo thứ nhất cân nặng 150 g, quả táo thứ hai cân nặng 180 g, quả bưởi cân nặng 800 g. Hỏi cả ba quả cân nặng bao nhiêu gam? Cả ba quả có nặng hơn 1 kg không?',b:[['giai',4]],a:['Hai quả táo cân nặng là:  150 + 180 = 330 (g)','Cả ba quả cân nặng là:  330 + 800 = 1130 (g)','Vì 1130 g > 1000 g = 1 kg nên cả ba quả nặng hơn 1 kg.','Đáp số: 1130 g; nặng hơn 1 kg.'],s:'Mỗi bước tính đúng: 0,15 điểm; kết luận so sánh đúng: 0,1 điểm.',lv:3},'Cộng cân nặng các quả; so sánh với 1 kg sau khi đổi 1 kg = 1000 g.',N3);
// Đề 8
mc(8,12,{q:'Số thích hợp thay cho dấu ? trong phép tính ? : 7 = 8 là:',o:['56','15','1','63'],lv:2},'Tìm số bị chia: lấy thương nhân số chia: 8 × 7 = 56. Bẫy: 15 là lấy 8 + 7.',CD);
mc(8,14,{q:'Có 54 học sinh đi thuyền, mỗi thuyền chở 6 học sinh. Số thuyền cần dùng là:',o:['9 thuyền','8 thuyền','48 thuyền','60 thuyền'],lv:3},'Mỗi thuyền chở 6 bạn, chia đều 54 bạn → 54 : 6 = 9. Bẫy: 48 và 60 là lấy trừ, cộng.',CD);
tl(8,23,{q:'Lớp 3A có 4 tổ, mỗi tổ có 8 bạn. Hỏi lớp 3A có tất cả bao nhiêu bạn?',b:[['giai',3]],a:['Lớp 3A có tất cả số bạn là:  8 × 4 = 32 (bạn)','Đáp số: 32 bạn.'],s:SG1,lv:3},'“Mỗi tổ 8 bạn, có 4 tổ” → 4 lần 8 → phép nhân 8 × 4.',HB);
tl(8,24,{q:'Nhà Hoa có 42 quả cam. Mẹ biếu bà một phần sáu số cam đó. Hỏi mẹ đã biếu bà bao nhiêu quả cam?',b:[['giai',3]],a:['Số cam mẹ biếu bà là:  42 : 6 = 7 (quả)','Đáp số: 7 quả cam.'],s:SG1,lv:3},'“Một phần sáu số cam” → chia 42 thành 6 phần bằng nhau, lấy một phần: 42 : 6 = 7.',HB);
tl(8,25,{q:'Hình tròn tâm O có bán kính OA = 8 cm. AB là một đường kính của hình tròn, M là trung điểm của đoạn thẳng OA. Tính độ dài đoạn thẳng AB và đoạn thẳng OM.',b:[['giai',3]],a:['AB = 8 × 2 = 16 (cm) (hoặc 8 + 8 = 16).','OM = 8 : 2 = 4 (cm).','Đáp số: AB = 16 cm; OM = 4 cm.'],s:'Mỗi đoạn thẳng tính đúng: 0,2 điểm.',lv:3},'Đường kính dài gấp đôi bán kính; M là trung điểm của OA nên OM bằng một nửa OA.',HB);
const chk=[[987,987],[345-128,217],[500-256,244],[20/4,5],[56/7,8],[63/7,9],[48/6,8],[42/6,7],[72/9,8],[9*6,54],[32/4,8],[3+7,10],[50*6,300],[24*3,72],[1000-(250+300),450],[1000-(350+250),400],[150+180+800,1130],[8*7,56],[54/6,9],[8*4,32],[42/6,7],[8*2,16],[8/2,4]];
chk.forEach(([a,b],i)=>{if(a!==b)throw new Error('patch chk '+i)});
module.exports={D,TD,FIX};
