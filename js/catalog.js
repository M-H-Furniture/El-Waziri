(function(g){
const categories=['نوم','أطفال','مطبخ','ركنية','مكتبة شاشة','جزامة','انتريه','سفرة','دنسوار','نيش','أخرى'];
// المنتجات تُضاف من صفحة المدير admin.html
const products=[];
const today=(d=new Date())=>new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit'}).format(d);
function pricing(p,now){const t=today(now);
 const on=p.sale>0&&p.sale<p.price&&(!p.saleStart||t>=p.saleStart)&&(!p.saleEnd||t<=p.saleEnd);
 return on?{current:p.sale,old:p.price,pct:Math.round((p.price-p.sale)/p.price*100),save:p.price-p.sale}:{current:p.price}}
const DIMS=['العرض','الطول','العمق'];
const joinSize=v=>{const t=DIMS.map((d,i)=>v[i]?.trim()?`${d}: ${v[i].trim()}`:'').filter(Boolean).join('، ');return t?t+' (سم)':''};
const splitSize=t=>{const v=DIMS.map(d=>(String(t||'').match(new RegExp(d+': ([^،(]+)'))||[])[1]?.trim()||'');if(t&&!v.some(Boolean))v[0]=String(t);return v};
const api={joinSize,splitSize,categories,products,pricing,money:n=>n.toLocaleString('en-US')+' ج.م'};
g.Catalog=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
