const fs=require('fs');
const path=require('path');const OUT=path.join(__dirname,'out');fs.mkdirSync(OUT,{recursive:true});
const {Document,Packer,Paragraph,TextRun,Table,TableRow,TableCell,WidthType,AlignmentType,BorderStyle,ShadingType,PageBreak,TabStopType,Footer,PageNumber,HeightRule,VerticalAlign,ImageRun}=require('docx');
const {D,TD}=require('../content/patch.js');
const W=9638,F="Times New Roman";let SZ=26,PA=80,PL=300;
const r=(t,o={})=>new TextRun({text:t,font:F,size:SZ,...o});
const p=(runs,o={})=>new Paragraph({children:Array.isArray(runs)?runs:[r(runs)],spacing:{after:PA,line:PL},...o});
const dots=()=>new Paragraph({spacing:{after:0,line:440},tabStops:[{type:TabStopType.RIGHT,position:W,leader:'dot'}],children:[r('\t')]});
const lines=n=>Array.from({length:n},dots);
const title=(t,o={})=>p([r(t,{bold:true,size:o.size||26})],{alignment:AlignmentType.CENTER,spacing:{after:o.after??40},...(o.pb?{pageBreakBefore:true}:{})});
const sec=t=>p([r(t,{bold:true})],{spacing:{before:200,after:100},keepNext:true});
const q=(n,t)=>p([r(n,{bold:true}),r(' '),r(t)],{keepNext:true,keepLines:true,spacing:{before:120,after:60}});
const T='\t';
const two=(a,b)=>p([r(a),new TextRun({text:T}),r(b)],{tabStops:[{type:TabStopType.LEFT,position:4800}],indent:{left:360},spacing:{after:60},keepNext:true});
const four=xs=>p(xs.map((x,i)=>[...(i?[new TextRun({text:T})]:[]),r(x)]).flat(),{tabStops:[2400,4800,7200].map(pos=>({type:TabStopType.LEFT,position:pos})),indent:{left:360},spacing:{after:60}});
const ind=t=>p([r(t)],{indent:{left:360},spacing:{after:60},keepNext:true});
const img=(f,w,h)=>new Paragraph({alignment:AlignmentType.CENTER,keepNext:true,spacing:{after:60},children:[new ImageRun({type:'png',data:fs.readFileSync(path.join(__dirname,`../assets/img/${f}.png`)),transformation:{width:w,height:h}})]});
const B={style:BorderStyle.SINGLE,size:6,color:"000000"},N={style:BorderStyle.NONE,size:0,color:"FFFFFF"};
const allB={top:B,bottom:B,left:B,right:B},noB={top:N,bottom:N,left:N,right:N};
const cell=(c,w,o={})=>new TableCell({children:Array.isArray(c)?c:(c instanceof Paragraph?[c]:[p(c)]),width:{size:w,type:WidthType.DXA},borders:o.borders||allB,margins:{top:50,bottom:50,left:100,right:100},shading:o.fill?{type:ShadingType.CLEAR,fill:o.fill,color:"auto"}:undefined,verticalAlign:o.va||VerticalAlign.TOP});
const table=(cols,rows,o={})=>new Table({width:{size:W,type:WidthType.DXA},columnWidths:cols,rows:rows.map((row,ri)=>new TableRow({cantSplit:true,height:o.h&&o.h[ri]?{value:o.h[ri],rule:HeightRule.ATLEAST}:undefined,children:row.map((c,i)=>cell(c,cols[i],{borders:o.borders,fill:o.headFill&&ri===0?o.headFill:undefined}))}))});
const C=t=>p([r(t)],{alignment:AlignmentType.CENTER,spacing:{after:0}});
const CB=t=>p([r(t,{bold:true})],{alignment:AlignmentType.CENTER,spacing:{after:0}});
const L='ABCD';
// sinh dãy đáp án cân bằng, không quá 2 chữ trùng liên tiếp
function keys(seed){let s=seed*9301+49297;const rnd=()=>(s=(s*9301+49297)%233280)/233280;
 for(;;){const a=[...'AAAABBBBCCCCDDD'];if(seed%2)a[14]='A';for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  if(!a.some((x,i)=>i>1&&x===a[i-1]&&x===a[i-2]))return a}}
const rng=ns=>{const out=[];let i=0;while(i<ns.length){let j=i;while(j+1<ns.length&&ns[j+1]===ns[j]+1)j++;out.push(i===j?`${ns[i]}`:`${ns[i]}–${ns[j]}`);i=j+1}return out.join(', ')};

function build(d){
 SZ=26;PA=80;PL=300;
 const K=keys(d.no);
 const mc=d.mc.map((m,i)=>{ if(m.k) return {...m,opts:m.o.map(x=>x.replace(/^[A-D]\. /,'')),key:m.k};
  const k=K[i],ki=L.indexOf(k),wr=m.o.slice(1),opts=[];let w=0;for(let j=0;j<4;j++)opts.push(j===ki?m.o[0]:wr[w++]);return {...m,opts,key:k}});
 const out=[
  title("ĐỀ LUYỆN TẬP TOÁN 3 – HỌC KỲ I",{size:30,pb:d.no>1&&build.combined}),
  title(`ĐỀ SỐ ${d.no} – ${d.ten}`),
  p([r("(Sách Kết nối tri thức với cuộc sống – Thời gian làm bài: 60 phút)",{italics:true})],{alignment:AlignmentType.CENTER,spacing:{after:160}}),
  p([r("Họ và tên: \t Lớp: \t")],{tabStops:[{type:TabStopType.RIGHT,position:6800,leader:'dot'},{type:TabStopType.RIGHT,position:W,leader:'dot'}],spacing:{after:160}}),
  table([2200,W-2200],[[CB("Điểm"),CB("Nhận xét của giáo viên")],["",""]],{h:[0,1000]}),
  sec("PHẦN I. TRẮC NGHIỆM (15 câu – 6 điểm)"),
  p([r("Khoanh vào chữ đặt trước câu trả lời đúng. Mỗi câu đúng được 0,4 điểm.",{italics:true})]),
 ];
 mc.forEach((m,i)=>{out.push(q(`Câu ${i+1}.`,m.q)); if(m.img) out.push(img(...m.img));
  const o=m.opts.map((x,j)=>`${L[j]}. ${x}`);
  if(o.some(x=>x.length>15)) out.push(two(o[0],o[1]),two(o[2],o[3])); else out.push(four(o));});
 out.push(sec("PHẦN II. TỰ LUẬN (10 câu – 4 điểm)"),p([r("Mỗi câu được 0,4 điểm.",{italics:true})]));
 d.tl.forEach((t,i)=>{out.push(q(`Câu ${16+i}.`,t.q));
  for(const n of t.b){const [ty,...a]=n;
   if(ty==='two')out.push(two(a[0],a[1]));else if(ty==='four')out.push(four(a[0]));else if(ty==='lines')out.push(...lines(a[0]));
   else if(ty==='p')out.push(ind(a[0]));else if(ty==='img')out.push(img(...a));
   else if(ty==='giai')out.push(p([r("Bài giải",{bold:true,underline:{}})],{alignment:AlignmentType.CENTER,spacing:{after:0},keepNext:true}),...lines(a[0]));
   else if(ty==='dt')out.push(table([2409,2410,2409,2410],[[C(a[0][0]),C(a[0][1]),C(""),C("")],["","","",""]],{borders:noB,h:[0,1300]}));}});
 // đáp án
 SZ=23;PA=0;PL=240;
 const all=[...d.mc,...d.tl],lvN=l=>all.map((x,i)=>x.lv===l?i+1:0).filter(Boolean);
 const nm=['','Nhận biết','Thông hiểu','Vận dụng'];
 const td=TD[d.no],tdp=t=>p([r('Tư duy: ',{bold:true}),r(t)]);
 out.push(title(`ĐÁP ÁN, TƯ DUY GIẢI VÀ HƯỚNG DẪN CHẤM – ĐỀ SỐ ${d.no}`,{size:26,after:160,pb:true}),
  sec("PHẦN I. TRẮC NGHIỆM (6 điểm – mỗi câu đúng 0,4 điểm)"),
  table([700,900,700,W-2300],[[CB("Câu"),CB("Đáp án"),CB("Mức"),CB("Tư duy giải")],...mc.map((m,i)=>[C(String(i+1)),C(m.key),C(String(m.lv)),p(td[i])])],{headFill:"E7E6E6"}),
  sec("PHẦN II. TỰ LUẬN (4 điểm – mỗi câu 0,4 điểm)"),
  table([700,8238,700],[[CB("Câu"),CB("Đáp án – Tư duy giải – Hướng dẫn chấm"),CB("Mức")],...d.tl.map((t,i)=>[C(String(16+i)),[...t.a.map(x=>p(x)),tdp(td[15+i]),p([r(t.s,{italics:true})])],C(String(t.lv))])],{headFill:"E7E6E6"}),
  sec("Ma trận mức độ"),
  table([4838,1600,1600,1600],[[CB("Mức độ"),CB("Số câu"),CB("Điểm"),CB("Tỉ lệ")],
   ...[1,2,3].map(l=>{const n=lvN(l);return [p(`Mức ${l} – ${nm[l]} (câu ${rng(n)})`,{spacing:{after:0}}),C(String(n.length)),C((n.length*0.4).toFixed(1).replace('.',',')),C(`${n.length*4}%`)]}),
   [CB("Tổng"),CB("25"),CB("10"),CB("100%")]],{headFill:"E7E6E6"}));
 return out;
}
const mk=children=>new Document({styles:{default:{document:{run:{font:F,size:26}}}},sections:[{properties:{page:{margin:{top:1134,bottom:1134,left:1134,right:1134}}},
 footers:{default:new Footer({children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({children:["Trang ",PageNumber.CURRENT],font:F,size:20})]})]})},children}]});
(async()=>{fs.mkdirSync('out',{recursive:true});
 for(const d of D){build.combined=false;fs.writeFileSync(path.join(OUT,`De${String(d.no).padStart(2,'0')}_Toan3_HK1_KNTT.docx`),await Packer.toBuffer(mk(build(d))));}
 build.combined=true;const all=D.flatMap(build);fs.writeFileSync(path.join(OUT,'Bo_de_luyen_tap_Toan3_HK1_KNTT.docx'),await Packer.toBuffer(mk(all)));
})();
