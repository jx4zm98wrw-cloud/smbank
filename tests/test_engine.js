const E=require('../src/lib/engine.js'),B=require('../public/bank.json');const qi=Object.fromEntries(B.q.map(q=>[q.id,q]));
let bad=0;
for(let s=1;s<=20;s++){for(const [upto,n] of [[6,25],[3,25],[1,15],[2,10],[6,15]]){
 const cds=[...Array(upto)].map((_,i)=>i+1);const d=E.build(B,{mode:'random',upto,cds,n,seed:s*100+upto},[]);
 const qs=d.items.map(x=>qi[x.id]);const lv=[1,2,3].map(l=>qs.filter(q=>q.lv===l).length);
 const over=qs.filter(q=>q.rq>upto).length;const dup=qs.length-new Set(d.items.map(x=>x.id)).size;
 const ok=qs.length===n&&over===0&&dup===0;if(!ok||d.notes.length){bad+=!ok;console.log('seed',s,'upto',upto,'n',n,'len',qs.length,'lv',lv,'over',over,'dup',dup,d.notes)}
}}
console.log('lỗi',bad,'/ 100 đề');
const p=E.build(B,{mode:'preset',de:3},[]);console.log(p.title,p.items.length);
const h=[{done:true,items:p.items,auto:Object.fromEntries(p.items.map((x,i)=>[x.id,i<10?0.4:0]))}];
console.log('chủ đề yếu',E.weak(B,h));const w=E.build(B,{mode:'weak',n:15,seed:7},h);console.log(w.title,w.items.length,w.notes);
