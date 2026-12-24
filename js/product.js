const STATUS={available:'متاح',order:'حسب الطلب',out:'غير متاح مؤقتًا',sold:'تم البيع'};
let shown=0;
function zoom(src){const img=el('img',{src,alt:'صورة مكبرة',onclick:()=>img.classList.toggle('zoomed')});
 $('#dlg').replaceChildren(el('button',{className:'gold',textContent:'إغلاق',onclick:()=>$('#dlg').close()}),el('div',{className:'zoombox'},img));$('#dlg').showModal()}
function render(){const p=products.find(x=>x.id===new URLSearchParams(location.search).get('id'));
 if(!p){$('#product').replaceChildren(el('p',{textContent:'هذا المنتج غير موجود أو لم يعد معروضًا.'}));return}
 document.title=p.name+' | معرض أثاث الوزيري';
 const imgs=p.images||[],main=pic(imgs[shown],p);if(imgs.length){main.onclick=()=>zoom(imgs[shown]);main.title='اضغط للتكبير';let x=0;main.ontouchstart=e=>x=e.touches[0].clientX;main.ontouchend=e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>40&&imgs.length>1){shown=(shown+(d>0?1:-1)+imgs.length)%imgs.length;render()}}}
 $('#crumbs').replaceChildren(el('a',{href:'index.html',textContent:'الرئيسية'}),el('a',{href:'index.html#cat='+encodeURIComponent(p.cat),textContent:p.cat}),el('span',{textContent:p.name,ariaCurrent:'page'}));
 const thumbs=imgs.length>1&&el('div',{className:'thumbs'},...imgs.map((u,i)=>el('button',{ariaPressed:String(i===shown),ariaLabel:'صورة '+(i+1),onclick:()=>{shown=i;render()}},el('img',{src:u,alt:''}))));
 const specs=[['القسم',p.cat],['المقاسات',p.size],['نوع الخشب',p.wood],['القماش',p.fabric],['اللون',p.color],['التوفر',STATUS[p.status]]].filter(s=>s[1]);
 $('#product').replaceChildren(el('div',{className:'gallery'},main,thumbs),el('div',{className:'info'},heart(p),el('h1',{textContent:p.name}),el('small',{textContent:'كود المنتج: '+p.code}),priceRow(p),p.status==='sold'&&el('p',{className:'sold',textContent:'تم بيع هذه القطعة، ويمكنك طلب نفس التصميم.'}),p.desc&&el('p',{textContent:p.desc}),
  el('dl',{},...specs.flatMap(([k,v])=>[el('dt',{textContent:k}),el('dd',{textContent:v})])),
  el('a',{className:'gold cta',textContent:p.status==='sold'?'اطلب نفس التصميم':'استفسر عبر واتساب',href:wa('استفسار عن '+message(p))}),
  el('button',{className:'ghost',textContent:'مشاركة الرابط',onclick:async e=>{try{if(navigator.share)await navigator.share({title:p.name,url:link(p)});else{await navigator.clipboard.writeText(link(p));e.target.textContent='تم نسخ الرابط'}}catch{}}})));
 const like=products.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,5);$('#similar').hidden=!like.length;$('#likeGrid').replaceChildren(...like.map(card))}
onFav=render;
if(API_URL)$('#product').replaceChildren(...skeleton(2));
loadProducts(render).then(render,()=>$('#product').replaceChildren('تعذر تحميل المنتج، حدّث الصفحة.'));
