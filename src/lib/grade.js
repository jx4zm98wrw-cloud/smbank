const G=(()=>{
const strip=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D');
const nz=s=>String(s??'').normalize('NFC').toLowerCase().trim().replace(/[.!?]+$/,'');
const raw_=s=>(String(s??'').match(/\d+/g)||[]).map(Number);
const nums=s=>(String(s??'').replace(/(\d)[.\s](?=\d{3}\b)/g,'$1').match(/\d+/g)||[]).map(Number);
function field(f,v){const [,ans,k='n']=f;const raw=String(v??'').trim();if(!raw)return false;
 if(k==='n'){const x=nums(raw);return x.length>0&&x[0]===Number(ans)}
 if(k==='s'){const m=raw.replace(/\s/g,'').match(/[<>=]/);return !!m&&m[0]===ans}
 if(k==='ds'){const t=strip(nz(raw)).replace(/\s/g,'');const val=/^(d|dung)$/.test(t)?'Đ':/^(s|sai)$/.test(t)?'S':'';return val===ans}
 if(k==='seq'){const ex=ans.split(';');const allNum=ex.every(t=>/^\d+$/.test(t));
  const got=allNum?raw_(raw).map(String):nz(raw).replace(/\s/g,'').split(/[;,]+/).filter(Boolean);
  return got.length===ex.length&&got.every((t,i)=>t===ex[i])}
 if(k==='set'){const ex=ans.split(';');const allNum=ex.every(t=>/^\d+$/.test(t));
  let got=allNum?raw_(raw).map(String):(strip(raw).replace(/\b(va|và)\b/gi,' ').toUpperCase().match(/[A-Z]+/g)||[]);
  got=[...new Set(got)];return got.length===ex.length&&ex.every(t=>got.includes(t))}
 const alts=ans.split('|').map(a=>nz(a).replace(/\s/g,''));const t=nz(raw).replace(/\s/g,'');
 return alts.includes(t)||alts.map(strip).includes(strip(t))}
function score(q,ans,pts){ // trả về điểm tự động (số) và mảng đúng/sai từng ô
 if(q.t==='mc'){const ok=ans===q.k;return {p:ok?pts:0,ok:[ok]}}
 const a=Array.isArray(ans)?ans:[];const ok=q.f.map((f,i)=>field(f,a[i]));
 const p=ok.filter(Boolean).length*pts/q.f.length;return {p,ok}}
return {field,score,nums};})();
if(typeof module!=='undefined')module.exports=G;
