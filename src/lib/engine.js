const E=(()=>{
const TPL={5:{mc:[2,1,0],tl:[1,0,1]},25:{mc:[9,4,2],tl:[3,4,3]},15:{mc:[6,2,1],tl:[1,3,2]},10:{mc:[4,1,1],tl:[1,2,1]}};
function rng(seed){let s=(seed>>>0)||1;return()=>(s=Math.imul(s^(s>>>15),2246822507)^Math.imul(s^(s>>>13),3266489909),(s>>>0)/4294967296)}
function shuffle(a,r){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
// lấy k câu từ pool, rải đều theo chủ đề, ưu tiên câu chưa làm
function pick(pool,k,seen,r,prefer){const by={};for(const q of shuffle(pool,r)){(by[q.cd]=by[q.cd]||[]).push(q)}
 for(const c in by)by[c].sort((a,b)=>prefer?(seen.has(a.id)-seen.has(b.id)):0);
 const cds=shuffle(Object.keys(by),r),out=[];let i=0,guard=0;
 while(out.length<k&&guard++<500){const c=cds[i++%cds.length];if(by[c]&&by[c].length)out.push(by[c].shift());if(cds.every(x=>!by[x]||!by[x].length))break}
 return out}
function build(bank,cfg,history){
 const seed=cfg.seed??Date.now();const r=rng(seed);const notes=[];
 if(cfg.mode==='retry'){const its=cfg.items.map(x=>({...x}));return {seed,title:'Sửa câu sai',items:its,notes,limit:Math.max(5,its.length*2)}}
 if(cfg.mode==='preset'){const de=bank.de.find(d=>d.no===cfg.de);
  return {seed,title:`Đề số ${de.no} – ${de.ten}`,items:de.ids.map(id=>({id})),notes,limit:60}}
 let cds=cfg.cds,upto=cfg.upto;const n=cfg.n||25;
 if(cfg.mode==='weak'){const w=weak(bank,history);if(!w.length)return {err:'Chưa có bài làm nào để tìm chủ đề yếu.'};
  cds=w.slice(0,2).map(x=>x.cd);upto=6;notes.push('Ôn chủ đề '+cds.join(' và '))}
 const seen=new Set((history||[]).flatMap(a=>a.items.map(x=>x.id)));
 const pool=bank.q.filter(q=>q.rq<=upto&&cds.includes(q.cd));
 const tpl=TPL[n]||TPL[25];const chosen=[];const used=new Set();
 for(const t of ['mc','tl'])for(let l=1;l<=3;l++){const need=tpl[t][l-1];if(!need)continue;
  let got=pick(pool.filter(q=>q.t===t&&q.lv===l&&!used.has(q.id)),need,seen,r,cfg.prefer!==false);
  if(got.length<need){const alt=[l===1?2:l-1,l===3?2:l+1];for(const al of alt){if(got.length>=need)break;
    const more=pick(pool.filter(q=>q.t===t&&q.lv===al&&!used.has(q.id)&&!got.includes(q)),need-got.length,seen,r,true);got=got.concat(more)}
   if(got.length<need)notes.push(`Thiếu ${need-got.length} câu ${t==='mc'?'trắc nghiệm':'tự luận'} mức ${l} trong phạm vi đã chọn`)}
  got.forEach(q=>used.add(q.id));chosen.push(...got)}
 chosen.sort((a,b)=>(a.t===b.t?0:a.t==='mc'?-1:1)||a.lv-b.lv);
 const items=chosen.map(q=>q.t==='mc'?{id:q.id,ord:shuffle([0,1,2,3],r)}:{id:q.id});
 const lim={25:60,15:35,10:25,5:12}[n]||60;
 return {seed,title:cfg.mode==='weak'?'Ôn chủ đề yếu':`Đề ngẫu nhiên – Chủ đề ${cds.slice().sort().join(', ')}`,items,notes,limit:lim}}
function weak(bank,history){const by={};const qi=Object.fromEntries(bank.q.map(q=>[q.id,q]));
 for(const a of history||[]){if(!a.done)continue;const pts=10/a.items.length;for(const it of a.items){const q=qi[it.id];if(!q)continue;
  const e=(a.ovr&&a.ovr[it.id]!=null)?a.ovr[it.id]:(a.auto?.[it.id]??0);(by[q.cd]=by[q.cd]||{g:0,m:0});by[q.cd].g+=e;by[q.cd].m+=pts}}
 return Object.entries(by).map(([cd,v])=>({cd:+cd,acc:v.g/v.m,m:v.m})).sort((a,b)=>a.acc-b.acc)}
return {build,weak,TPL};})();
if(typeof module!=='undefined')module.exports=E;
