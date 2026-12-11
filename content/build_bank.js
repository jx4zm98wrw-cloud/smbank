const fs=require('fs'),path=require('path');const OUT=path.join(__dirname,'../public/bank.json');const {D,TD}=require('./patch.js');const F=require('./fields.js');const TG=require('./tags.js');
const L='ABCD';
function keys(seed){let s=seed*9301+49297;const rnd=()=>(s=(s*9301+49297)%233280)/233280;
 for(;;){const a=[...'AAAABBBBCCCCDDD'];if(seed%2)a[14]='A';for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  if(!a.some((x,i)=>i>1&&x===a[i-1]&&x===a[i-2]))return a}}
const TEN={1:'Ôn tập và bổ sung',2:'Bảng nhân, bảng chia',3:'Hình phẳng, hình khối',4:'Nhân, chia trong phạm vi 100',5:'Đơn vị đo mm, g, ml, °C',6:'Nhân, chia trong phạm vi 1000',7:'Ôn tập học kỳ I',8:'Ôn tập giữa học kỳ I',9:'Kiểm tra cuối học kỳ I'};
const Q=[],DE=[];
for(const d of D){const K=keys(d.no);const ids=[];
 d.mc.forEach((m,i)=>{let opts,key;
  if(m.k){opts=m.o.map(x=>x.replace(/^[A-D]\. /,''));key=L.indexOf(m.k)}
  else{const ki=L.indexOf(K[i]);const wr=m.o.slice(1);opts=[];let w=0;for(let j=0;j<4;j++)opts.push(j===ki?m.o[0]:wr[w++]);key=ki}
  const tg=d.no<=6?[d.no,d.no]:TG[d.no][i];
  const id=`${d.no}-${i+1}`;ids.push(id);
  Q.push({id,t:'mc',cd:tg[0],rq:tg[1],lv:m.lv,q:m.q,img:m.img?m.img[0]:null,o:opts,k:key,td:TD[d.no][i]});});
 d.tl.forEach((t,i)=>{const n=16+i,id=`${d.no}-${n}`;const tg=d.no<=6?[d.no,d.no]:TG[d.no][n-1];
  let q=t.q,body=t.b.map(b=>b[0]==='p'?['p',b[1].replace(/\s*☐/g,'')]:b[0]==='two'?['two',b[1].replace(/\s*☐/g,''),b[2].replace(/\s*☐/g,'')]:b).filter(b=>!['lines','giai'].includes(b[0])).map(b=>b[0]==='img'?['img',b[1]]:b[0]==='dt'?['p','Đặt tính ra giấy nháp: '+b[1].join(';   ')]:b[0]==='four'?['p',b[1].join('     ')]:b[0]==='two'?['p',b[1]+'     '+b[2]]:b);
  if(id==='3-18'){q='Quan sát hình tròn tâm O rồi viết vào chỗ chấm:';body=[['img','circle'],...body]}
  const f=F[id];if(!f)throw 'thiếu '+id;
  Q.push({id,t:'tl',cd:tg[0],rq:tg[1],lv:t.lv,q,b:body,f,a:t.a,s:t.s,td:TD[d.no][n-1],giai:t.b.some(b=>b[0]==='giai'||b[0]==='dt')});ids.push(id)});
 DE.push({no:d.no,ten:TEN[d.no],ids});}
// kiểm tra
if(Q.length!==225)throw 'số câu '+Q.length;
for(const q of Q){if(q.rq<q.cd)throw 'rq<cd '+q.id; if(q.t==='mc'&&!(q.k>=0&&q.k<4))throw q.id}
const lv=[1,2,3].map(l=>Q.filter(q=>q.lv===l).length);
const img={};for(const n of ['circle','tri3','points','angles','rect3'])img[n]=fs.statSync(path.join(__dirname,'../assets/img/'+n+'.png')).size;
fs.writeFileSync(OUT,JSON.stringify({v:1,de:DE,q:Q}));
console.log('ok',Q.length,'mức',lv,'kb',(fs.statSync(OUT).size/1024).toFixed(0),img);
const cdc={};Q.forEach(q=>{cdc[q.cd]=(cdc[q.cd]||0)+1});console.log('theo chủ đề',cdc);
