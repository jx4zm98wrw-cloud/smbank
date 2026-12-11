const GM=(()=>{
const XPQ={1:4,2:6,3:10};
const TITLES=['Mầm non toán học','Bạn nhỏ chăm chỉ','Nhà thám hiểm số','Hiệp sĩ phép tính','Thuyền trưởng bảng nhân','Phù thủy con số','Đại sư Toán 3'];
const need=L=>60*L*(L-1);              // XP cần để đạt cấp L
function level(xp){let L=1;while(need(L+1)<=xp)L++;return {L,title:TITLES[Math.min(L,TITLES.length)-1],from:need(L),to:need(L+1),pct:(xp-need(L))/(need(L+1)-need(L))}}
// 12 con giáp; con giáp của bé được tặng, các bạn còn lại đổi bằng xu. Bạn Cú là thầy giáo, không nằm trong danh sách.
const BUDDIES=[{k:'ty',chi:'Tý',n:'Chuột Einstein',p:40},{k:'suu',chi:'Sửu',n:'Trâu Edison',p:60},{k:'dan',chi:'Dần',n:'Hổ Curie',p:80},{k:'mao',chi:'Mão',n:'Mèo Katherine',p:100},{k:'thin',chi:'Thìn',n:'Rồng Gauss',p:300},{k:'ti',chi:'Tỵ',n:'Rắn Khổng Tử',p:120},
 {k:'ngo',chi:'Ngọ',n:'Ngựa Newton',p:140},{k:'mui',chi:'Mùi',n:'Dê Euclid',p:160},{k:'than',chi:'Thân',n:'Khỉ Archimedes',p:180},{k:'dau',chi:'Dậu',n:'Gà Pasteur',p:200},{k:'tuat',chi:'Tuất',n:'Chó Keller',p:220},{k:'hoi',chi:'Hợi',n:'Heo Hawking',p:250}];
// con giáp theo năm sinh dương lịch (gợi ý; bé sinh trước Tết có thể thuộc năm trước)
const chiOf=y=>BUDDIES[(((+y-4)%12)+12)%12].k;
// chuyển hồ sơ từ bộ 6 linh vật cũ: Mèo Mun -> Mèo Tam Thể, Rồng Con -> Rồng Ngọc, Rùa/Cáo/Gấu hoàn xu
const OLD={meo:'mao',rong:'thin'},REFUND={rua:70,cao:110,gau:160};
function migrate(prof){if(prof.zv===1)return prof;const p=JSON.parse(JSON.stringify(prof));const owned=[];let refund=0;
 for(const k of p.owned||[]){if(OLD[k])owned.push(OLD[k]);else if(REFUND[k])refund+=REFUND[k];else if(BUDDIES.some(b=>b.k===k))owned.push(k)}
 p.owned=[...new Set(owned)];p.coins=(p.coins||0)+refund;if(refund)p.refund=refund;
 p.buddy=OLD[p.buddy]||(BUDDIES.some(b=>b.k===p.buddy)?p.buddy:null);if(!p.buddy&&p.owned.length)p.buddy=p.owned[0];p.zv=1;return p}
// tặng con giáp đầu tiên (chỉ khi bé chưa có bạn nào)
function start(prof,k){const p=JSON.parse(JSON.stringify(prof));if((p.owned||[]).length||!BUDDIES.some(b=>b.k===k))return p;p.owned=[k];p.buddy=k;p.zv=1;return p}
const REG={1:'Đồi Số Đếm',2:'Rừng Bảng Nhân',3:'Thung Lũng Hình',4:'Sông Nhân Chia',5:'Chợ Đo Lường',6:'Núi Nghìn Sao'};
const BADGES=[
 {k:'first',n:'Bước đầu tiên',d:'Nộp bài đầu tiên',g:'1',c:'#3d7bfd'},
 {k:'perfect',n:'Điểm 10',d:'Đạt 10 điểm một bài',g:'10',c:'#ff6f4f'},
 {k:'streak3',n:'Chăm chỉ',d:'Luyện tập 3 ngày liền',g:'3',c:'#f2a20c'},
 {k:'streak7',n:'Siêu chăm',d:'Luyện tập 7 ngày liền',g:'7',c:'#e2477a'},
 {k:'tests10',n:'Kiên trì',d:'Hoàn thành 10 bài',g:'K',c:'#22a865'},
 {k:'fixer',n:'Sửa sai',d:'Hoàn thành một lượt sửa câu sai',g:'↺',c:'#0f9fb0'},
 {k:'daily5',n:'Thử thách',d:'Hoàn thành 5 thử thách hôm nay',g:'5',c:'#8a5cf6'},
 {k:'star3',n:'Chinh phục',d:'Đạt 3 sao ở một vùng đất',g:'★',c:'#d4a106'},
 {k:'explorer',n:'Nhà thám hiểm',d:'Có sao ở cả 6 vùng đất',g:'6',c:'#2c4bd8'},
 {k:'friends',n:'Bạn bè khắp nơi',d:'Có 3 linh vật',g:'3',c:'#a0522d'}];
const dayKey=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const prevDay=k=>{const [y,m,d]=k.split('-').map(Number);return dayKey(new Date(y,m-1,d-1).getTime())};
function regionStars(atts,total,cd){let best=-1;for(const a of atts)if(a.done&&a.cfg&&a.cfg.kind==='map'&&a.cfg.cds&&a.cfg.cds.length===1&&a.cfg.cds[0]===cd)best=Math.max(best,total(a));
 return best>=9?3:best>=7?2:best>=5?1:0}
// tính thưởng cho một bài vừa nộp; trả về phần thưởng và hồ sơ mới (không sửa hồ sơ cũ)
function reward(prof,a,prev,qi,earned,total){
 const pts=10/a.items.length,kind=a.cfg?.kind||'assign';
 const seen=new Set();for(const b of prev)if(b.done)for(const it of b.items)if(earned(b,it.id)>=10/b.items.length-1e-9)seen.add(it.id);
 let xp=0;for(const it of a.items){const q=qi[it.id];if(!q)continue;const f=Math.max(0,Math.min(1,earned(a,it.id)/pts));
  let m=seen.has(it.id)?.5:1;if(kind==='retry')m*=.5;xp+=Math.round(XPQ[q.lv]*f*m)}
 const sc=total(a),answered=a.items.filter(it=>{const v=a.ans[it.id];return v!=null&&(!Array.isArray(v)||v.some(x=>String(x??'').trim()))}).length;
 const bonus=[];if(answered>=a.items.length/2&&kind!=='retry'){xp+=20;bonus.push('Hoàn thành bài +20')}
 if(sc>=9.95&&kind!=='retry'){xp+=30;bonus.push('Điểm tuyệt đối +30')}
 const today=dayKey(a.ended||Date.now());const p=JSON.parse(JSON.stringify(prof));
 let coins=Math.round(xp/10);
 if(kind==='daily'&&p.daily?.d!==today){xp+=20;coins+=10;bonus.push('Thử thách hôm nay +20');p.daily={d:today};p.dailyN=(p.dailyN||0)+1}
 const st=p.streak||{};if(st.d!==today){p.streak={d:today,n:st.d===prevDay(today)?(st.n||0)+1:1}}
 const before=level(p.xp||0);p.xp=(p.xp||0)+xp;p.coins=(p.coins||0)+coins;const after=level(p.xp);
 if(kind==='retry')p.fixes=(p.fixes||0)+1;
 const all=[a,...prev.filter(x=>x.id!==a.id)].filter(x=>x.done);const had=new Set(p.badges||[]);const got=[];
 const has=k=>had.has(k)||got.includes(k);const give=k=>{if(!has(k))got.push(k)};
 give('first');if(all.some(x=>total(x)>=9.95))give('perfect');if(p.streak.n>=3)give('streak3');if(p.streak.n>=7)give('streak7');
 if(all.filter(x=>x.cfg?.kind!=='retry').length>=10)give('tests10');if((p.fixes||0)>=1)give('fixer');if((p.dailyN||0)>=5)give('daily5');
 const rs=[1,2,3,4,5,6].map(c=>regionStars(all,total,c));if(rs.some(s=>s===3))give('star3');if(rs.every(s=>s>=1))give('explorer');
 if((p.owned||[]).length>=3)give('friends');
 p.badges=[...had,...got];
 return {rw:{xp,coins,bonus,before:before.L,after:after.L,badges:got,streak:p.streak.n},prof:p}}
function buy(prof,k){const b=BUDDIES.find(x=>x.k===k);const p=JSON.parse(JSON.stringify(prof));p.owned=p.owned||[];
 if(!b||p.owned.includes(k))return {err:'Đã có'};if((p.coins||0)<b.p)return {err:'Chưa đủ xu'};
 p.coins-=b.p;p.owned.push(k);p.buddy=k;const got=[];if(p.owned.length>=3&&!(p.badges||[]).includes('friends')){got.push('friends');p.badges=[...(p.badges||[]),'friends']}return {prof:p,badges:got}}
return {level,reward,buy,start,migrate,chiOf,regionStars,dayKey,prevDay,BUDDIES,REG,BADGES,XPQ,need};})();
if(typeof module!=='undefined')module.exports=GM;
