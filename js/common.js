const {categories,products,pricing,money}=Catalog,$=s=>document.querySelector(s);
let favs=[],onFav=()=>{};
try{const s=JSON.parse(localStorage.getItem('wz-favs'));if(Array.isArray(s))favs=s}catch{}
function el(tag,props={},...kids){const e=Object.assign(document.createElement(tag),props);e.append(...kids.filter(Boolean));return e}
const pic=(u,p)=>u?el('img',{className:'ph',src:u,alt:p.name,loading:'lazy'}):el('div',{className:'ph'});
function priceRow(p){const x=pricing(p);return el('div',{className:'price'},x.old&&el('s',{textContent:money(x.old)}),el('b',{textContent:money(x.current)}),x.save&&el('small',{textContent:'وفّر '+money(x.save)}))}
const link=p=>new URL('product.html?id='+encodeURIComponent(p.id),location.href).href;
function message(p){const x=pricing(p);return `${p.status==='sold'?'أريد نفس تصميم: ':''}${p.name} (${p.code}) بسعر ${money(x.current)}${x.old?' بدلًا من '+money(x.old):''}\n${link(p)}`}
const wa=text=>'https://wa.me/201114010151?text='+encodeURIComponent(text);
function heart(p){const f=favs.includes(p.id);return el('button',{className:'fav',ariaPressed:String(f),ariaLabel:(f?'إزالة من المفضلة: ':'أضف للمفضلة: ')+p.name,onclick:()=>{favs=f?favs.filter(i=>i!==p.id):[...favs,p.id];try{localStorage.setItem('wz-favs',JSON.stringify(favs))}catch{}onFav();toast(f?'أزيل من المفضلة':'أضيف إلى المفضلة')}},el('img',{src:`assets/icons/heart-${f?'filled':'empty'}.webp`,alt:'',width:22,height:22}))}
function card(p){const x=pricing(p),fresh=p.created&&Date.now()-Date.parse(p.created)<14*864e5;return el('article',{className:'card'},fresh&&el('span',{className:'new'+(x.pct?' low':''),textContent:'جديد'}),el('a',{href:link(p)},pic(p.images?.[0],p)),p.status==='sold'&&el('p',{className:'sold',textContent:'تم البيع • متاح بنفس التصميم'}),x.pct&&el('span',{className:'badge',textContent:`خصم ${x.pct}%`}),heart(p),
 el('h3',{textContent:p.name}),el('small',{textContent:p.code}),priceRow(p),
 el('div',{className:'acts'},el('a',{className:'more',textContent:'عرض التفاصيل',href:link(p)}),el('a',{textContent:'واتساب',href:wa('استفسار عن '+message(p))})))}
// يعرض النسخة المحفوظة فورًا ثم يحدّثها
async function loadProducts(cached){if(!API_URL)return;const set=l=>products.splice(0,products.length,...l);
 try{const old=JSON.parse(localStorage.getItem('wz-products'));if(Array.isArray(old)&&old.length){set(old);cached?.()}}catch{}
 try{const list=(await api('listProducts')).reverse();set(list);try{localStorage.setItem('wz-products',JSON.stringify(list))}catch{}}
 catch(e){if(!products.length)throw e;toast('تعذر التحديث، قد تكون الأسعار قديمة')}}
let toastTimer;
const note=el('div',{className:'toast',role:'status'});document.body.append(note);
function toast(t){note.textContent=t;note.classList.add('on');clearTimeout(toastTimer);toastTimer=setTimeout(()=>note.classList.remove('on'),1800)}
const skeleton=n=>Array.from({length:n},()=>el('div',{className:'skel'}));
document.body.append(el('nav',{className:'bar',ariaLabel:'التنقل السريع'},...[['الرئيسية','home','index.html'],['الأقسام','categories','index.html#cats'],['البحث','search','index.html#search'],['المفضلة','heart-filled','index.html#favorites']].map(([t,i,h])=>el('a',{href:h},el('img',{src:`assets/icons/${i}.webp`,alt:'',width:22,height:22}),el('span',{textContent:t})))));
const icon=n=>el('img',{src:`assets/icons/${n}.webp`,alt:'',width:22,height:22});
const side=el('dialog',{className:'side',ariaLabel:'القائمة'},
 el('button',{className:'x',textContent:'×',ariaLabel:'إغلاق القائمة',onclick:()=>side.close()}),
 el('div',{className:'brand'},el('img',{src:'assets/logo.webp',alt:'',width:96,height:96}),el('b',{textContent:'معرض أثاث الوزيري'})),
 el('h2',{textContent:'للتواصل'}),
 ...[['اتصال','phone','tel:01114010151'],['واتساب','whatsapp','https://wa.me/201114010151'],['فيسبوك','facebook','https://www.facebook.com/elwaziri.modern']].map(([t,i,h])=>el('a',{href:h},icon(i),el('span',{textContent:t}))),
 el('a',{href:'request.html'},el('span',{textContent:'اطلب مقاسك وتصميمك'})),
 el('a',{className:'about-side',href:'about.html',ariaLabel:'من نحن',title:'من نحن'},icon('about'),el('span',{textContent:'من نحن'})),
 el('button',{type:'button',className:'gold',id:'install',hidden:true,textContent:'تثبيت التطبيق'}),
 el('p',{textContent:'محافظة الأقصر - مركز إسنا - بجوار ميدان المحكمة'}),
 el('footer',{dir:'ltr',textContent:'ALL RIGHTS RESERVED © XERNEL0x58'}));
side.onclick=e=>{if(e.target===side)side.close()};
const burger=el('button',{type:'button',ariaLabel:'فتح القائمة',onclick:()=>side.showModal()},icon('menu'),el('span',{textContent:'القائمة'}));
document.body.append(side);document.querySelector('.bar').append(burger);
let installEvent;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;side.querySelector('#install').hidden=false});
side.querySelector('#install').onclick=async e=>{e.target.hidden=true;await installEvent?.prompt()};
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
