const GM=require('../src/lib/game.js'),B=require('../public/bank.json'),E=require('../src/lib/engine.js');const qi=Object.fromEntries(B.q.map(q=>[q.id,q]));
const earned=(a,id)=>a.ovr&&a.ovr[id]!=null?a.ovr[id]:(a.auto[id]??0);const total=a=>a.items.reduce((s,it)=>s+earned(a,it.id),0);
const mk=(ids,okN,kind,t,cds)=>{const pts=10/ids.length;return {id:'a'+t,done:true,ended:t,started:t,cfg:{kind,cds},items:ids.map(id=>({id})),ans:Object.fromEntries(ids.map(id=>[id,0])),auto:Object.fromEntries(ids.map((id,i)=>[id,i<okN?pts:0])),ovr:{}}};
let prof={name:'Bo',xp:0,coins:0,owned:['cu'],buddy:'cu',badges:[]};const day=86400000,t0=new Date(2026,11,1,9).getTime();const atts=[];
// ngày 1: đề cấp sẵn 25 câu đúng hết
const de1=B.de[0].ids;let a=mk(de1,25,'assign',t0);let r=GM.reward(prof,a,atts,qi,earned,total);console.log('bài 1',r.rw);prof=r.prof;atts.unshift(a);
// cùng đề làm lại: XP câu đã đúng chỉ còn nửa
a=mk(de1,25,'assign',t0+1000);r=GM.reward(prof,a,atts,qi,earned,total);console.log('làm lại cùng đề',r.rw.xp,'(phải ít hơn bài 1)');prof=r.prof;atts.unshift(a);
// ngày 2,3: daily, streak
for(let d=1;d<=2;d++){const d5=E.build(B,{mode:'random',upto:6,cds:[1,2,3,4,5,6],n:5,seed:d},[]);console.log('daily items',d5.items.length);a=mk(d5.items.map(x=>x.id),4,'daily',t0+d*day,[1,2,3,4,5,6]);r=GM.reward(prof,a,atts,qi,earned,total);console.log('ngày',d+1,r.rw);prof=r.prof;atts.unshift(a)}
// daily lần 2 trong ngày: không có thưởng daily
const d5=E.build(B,{mode:'random',upto:6,cds:[1,2,3,4,5,6],n:5,seed:9},[]);a=mk(d5.items.map(x=>x.id),5,'daily',t0+2*day+5000,[1,2,3,4,5,6]);r=GM.reward(prof,a,atts,qi,earned,total);console.log('daily lặp',r.rw.bonus);prof=r.prof;atts.unshift(a);
// map vùng 3 đạt 9 điểm -> 3 sao
const m3=E.build(B,{mode:'random',upto:3,cds:[3],n:10,seed:3},[]);a=mk(m3.items.map(x=>x.id),9,'map',t0+2*day+9000,[3]);r=GM.reward(prof,a,atts,qi,earned,total);console.log('map',r.rw);prof=r.prof;atts.unshift(a);
console.log('sao vùng 3',GM.regionStars(atts,total,3),'vùng 1',GM.regionStars(atts,total,1));
// sửa sai
a=mk(['1-1','1-2'],2,'retry',t0+2*day+9500);r=GM.reward(prof,a,atts,qi,earned,total);console.log('retry',r.rw);prof=r.prof;atts.unshift(a);
console.log('hồ sơ',{xp:prof.xp,coins:prof.coins,streak:prof.streak,badges:prof.badges},GM.level(prof.xp));
console.log('mua rùa',GM.buy(prof,'rua').err||'ok','mua rồng',GM.buy(prof,'rong').err||'ok');
for(const x of [0,99,100,299,300,1000,5000])console.log(x,GM.level(x).L,GM.level(x).title);
