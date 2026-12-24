let cat='',onlyFav=false,ready=!API_URL,failed=false;
function until(p){if(!p.saleEnd)return '';
 const days=Math.round((Date.parse(p.saleEnd)-Date.parse(new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo'}).format(new Date())))/864e5);
 return `ينتهي ${new Date(p.saleEnd+'T12:00:00').toLocaleDateString('ar-EG',{day:'numeric',month:'long'})} (${days?'الأيام المتبقية: '+days:'آخر يوم'})`}
function render(){const all=ready?products:[],q=$('#q').value.trim().toLowerCase(),min=+$('#min').value||0,max=+$('#max').value||Infinity,color=$('#color').value,sort=$('#sort').value;
 const list=all.filter(p=>{const x=pricing(p);return (!cat||p.cat===cat)&&(!onlyFav||favs.includes(p.id))&&(p.name+' '+p.code).toLowerCase().includes(q)&&x.current>=min&&x.current<=max&&(!color||p.color===color)&&(!$('#sale').checked||x.old)});
 const by={low:(a,b)=>pricing(a).current-pricing(b).current,high:(a,b)=>pricing(b).current-pricing(a).current,off:(a,b)=>(pricing(b).pct||0)-(pricing(a).pct||0)}[sort];if(by)list.sort(by);
 $('#grid').replaceChildren(...(ready||failed?list.map(card):skeleton(4)));$('#empty').hidden=list.length>0||(!ready&&!failed);rooms(all);
 $('#empty').textContent=failed?'تعذر تحميل المنتجات، حدّث الصفحة.':products.length?'لا توجد منتجات مطابقة. اضغط «عرض الكل».':'لا توجد منتجات بعد.';
 const offers=all.filter(p=>pricing(p).old);$('#offers').hidden=!offers.length||!!(cat||q||onlyFav);
 $('#offerGrid').replaceChildren(...offers.map(p=>{const c=card(p);c.append(el('p',{className:'until',textContent:until(p)}));return c}));
 $('#favBtn').ariaPressed=onlyFav;$('#share').hidden=!(onlyFav&&list.length);
 $('#title').textContent=q?'نتائج البحث':onlyFav?'المفضلة':cat||'أحدث المنتجات';
 document.querySelectorAll('#cats button').forEach(b=>b.ariaPressed=b.textContent===cat)}
function show(c='',fav=false){cat=c;onlyFav=fav;$('#q').value='';$('#filters').reset();render()}
function colors(){$('#color').replaceChildren(new Option('كل الألوان',''),...[...new Set(products.map(p=>p.color).filter(Boolean))].map(c=>new Option(c)))}
function rooms(all){$('#roomList').replaceChildren(...ROOMS.map(r=>{const items=all.filter(p=>r.cats.includes(p.cat)).slice(0,5);return items.length&&el('article',{className:'room'},el('h3',{textContent:r.title}),r.image?el('img',{className:'scene',src:r.image,alt:r.title,loading:'lazy'}):null,el('div',{className:'strip'},...items.map(card)))}).filter(Boolean));$('#rooms').hidden=!$('#roomList').children.length||!!(cat||onlyFav||$('#q').value)}
const sheet=on=>{$('#filters').classList.toggle('open',on);$('#shade').hidden=!on};
$('#filterBtn').onclick=()=>sheet(true);$('#shade').onclick=$('#apply').onclick=()=>sheet(false);
function route(){const h=decodeURIComponent(location.hash.slice(1));
 if(h==='favorites'){show('',true);$('#products').scrollIntoView()}
 else if(h==='search'){$('.top').classList.add('searching');$('#q').focus()}
 else if(h.startsWith('cat=')){show(h.slice(4));$('#products').scrollIntoView()}}
addEventListener('hashchange',route);
document.addEventListener('click',e=>{const x=e.target.closest('.bar a');if(x&&x.hash&&x.hash===location.hash){e.preventDefault();route()}});
onFav=render;
$('#cats').append(...categories.map(c=>el('button',{textContent:c,onclick:()=>show(c)})));
$('#filters').oninput=render;$('#filters').onsubmit=e=>e.preventDefault();
const hints=el('div',{className:'hints',hidden:true});$('.top').append(hints);
function suggest(){const q=$('#q').value.trim().toLowerCase(),found=q?products.filter(p=>(p.name+' '+p.code).toLowerCase().includes(q)).slice(0,5):[];
 hints.hidden=!found.length;hints.replaceChildren(...found.map(p=>el('a',{href:link(p)},p.images?.[0]&&el('img',{src:p.images[0],alt:''}),el('span',{textContent:p.name}),el('b',{textContent:money(pricing(p).current)}))))}
$('#q').oninput=()=>{cat='';onlyFav=false;render();suggest()};
document.addEventListener('click',e=>{if(!e.target.closest('.hints,#q'))hints.hidden=true});
addEventListener('keydown',e=>{if(e.key==='Escape')hints.hidden=true});
$('#searchBtn').onclick=()=>{const open=$('.top').classList.toggle('searching');$('#searchBtn').ariaExpanded=open;if(open)$('#q').focus();else{$('#q').value='';render()}};
$('#all').onclick=()=>show();$('#favBtn').onclick=()=>show('',!onlyFav);
$('#share').onclick=()=>open(wa(products.filter(p=>favs.includes(p.id)).map(message).join('\n\n')),'_blank');
colors();render();route();
loadProducts(()=>{ready=true;colors();render();route()}).then(()=>{ready=true;colors();render();route()},()=>{failed=true;render()});
