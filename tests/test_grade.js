const G=require('../src/lib/grade.js');const B=require('../public/bank.json');
let full=0,zero=0;
for(const q of B.q){
 const right=q.t==='mc'?q.k:q.f.map(f=>{const a=f[1].split('|')[0];return f[2]==='seq'?a.split(';').join(', '):f[2]==='set'?a.split(';').reverse().join(', '):a});
 const wrong=q.t==='mc'?(q.k+1)%4:q.f.map(f=>f[2]==='s'?(f[1]==='<'?'>':'<'):f[2]==='ds'?(f[1]==='Đ'?'S':'Đ'):'999999');
 if(Math.abs(G.score(q,right,0.4).p-0.4)<1e-9)full++;else console.log('FULL FAIL',q.id,right);
 if(G.score(q,wrong,0.4).p===0)zero++;else console.log('ZERO FAIL',q.id);
}
console.log('đúng đủ điểm',full,'/225; sai 0 điểm',zero,'/225');
// các cách nhập thực tế
const t=(f,v,e)=>{const r=G.field(f,v);if(r!==e)console.log('CASE FAIL',f,v,r)};
t(['','1130','n'],'1.130 g',true);t(['','1130','n'],'1130g',true);t(['','217','n'],'217 kg gạo',true);t(['','217','n'],'',false);
t(['','258;285;528;582','seq'],'258 285 528 582',true);t(['','258;285;528;582','seq'],'258;528;285;582',false);
t(['','850g;990g;1kg;1200g','seq'],'850 g, 990 g, 1 kg, 1200 g',true);t(['','1200ml;1l;950ml;99ml','seq'],'1200ml; 1 l; 950 ml; 99ml',true);
t(['','OA;OB;OC','set'],'OB, OA và OC',true);t(['','OA;OB;OC','set'],'oa, ob',false);t(['','A;B;C','set'],'a, b, c',true);
t(['','1;3','set'],'góc 1 và góc 3',true);t(['','bằng','t'],'Bằng',true);t(['','bằng','t'],'bang',true);
t(['','°c|độc|oc|c|độ','t'],'°C',true);t(['','°c|độc|oc|c|độ','t'],'độ C',true);t(['','mm','t'],'ml',false);
t(['','Đ','ds'],'đ',true);t(['','Đ','ds'],'d',true);t(['','S','ds'],'sai',true);t(['','<','s'],' < ',true);
t(['','có|co|nặng hơn|nanghon|có nặng hơn','t'],'Có',true);t(['','AB|BA','t'],'ab',true);
console.log('xong kiểm thử nhập liệu');
