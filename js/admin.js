const $=s=>document.querySelector(s),f=$('#form'),say=t=>$('#msg').textContent=t;
let token=sessionStorage.getItem('wz-token'),images=[],busy=false;
f.cat.append(...Catalog.categories.map(c=>new Option(c)));
function view(on){$('#login').hidden=on;$('#dash').hidden=!on}
async function call(action,data){try{return await api(action,{token,...data})}catch(e){if(e.auth){token=null;sessionStorage.clear();view(false)}say(e.message);throw e}}
let drag;
function move(from,to){images.splice(to,0,...images.splice(from,1));thumbs()}
function thumbs(){$('#thumbs').replaceChildren(...images.map((u,i)=>{const d=document.createElement('figure'),m=new Image();d.draggable=true;m.src=u;m.alt='صورة '+(i+1);
 d.ondragstart=e=>{drag=i;e.dataTransfer.setData('text/plain',i)};d.ondragover=e=>e.preventDefault();d.ondrop=e=>{e.preventDefault();move(drag,i)};d.append(m);
 const btn=(t,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=fn;d.append(b)};
 if(i)btn('★ اجعلها رئيسية',()=>move(i,0));else d.append('الصورة الرئيسية');btn('حذف',()=>{images.splice(i,1);thumbs()});return d}))}
function tab(name){for(const b of document.querySelectorAll('.tabs button')){const on=b.dataset.tab===name;b.ariaSelected=on;$('#'+b.dataset.tab).hidden=!on}
 if(name==='requests')requests().catch(()=>{})}
for(const b of document.querySelectorAll('.tabs button'))b.onclick=()=>tab(b.dataset.tab);
async function requests(){const all=await call('adminRequests');$('#requests').replaceChildren(...(all.length?all.map(r=>{const d=document.createElement('div');d.className='item';
 const add=(t,h)=>{const x=document.createElement(h?'a':'p');x.textContent=t;if(h){x.href=h;x.target='_blank';x.rel='noopener';x.className='ghost'}d.append(x)};
 add(`${r.id} - ${r.name} - ${r.cat}`);add(r.details+(r.size?' | المقاسات: '+r.size:''));add('اتصال '+r.phone,'tel:'+r.phone);if(/^https:/.test(r.image))add('عرض الصورة',r.image);return d}):['لا توجد طلبات بعد.']))}
tab('products');
let items=[];
function ask(p){$('#confirm p').textContent=`حذف «${p.name}» نهائيًا؟ لا يمكن التراجع.`;$('#confirm').showModal();
 $('#no').onclick=()=>$('#confirm').close();
 $('#yes').onclick=async()=>{$('#confirm').close();say('جارٍ الحذف');try{await call('deleteProduct',{id:p.id});if(f.elements.id.value===p.id)f.reset();say('تم الحذف');await list();tab('products')}catch{}}}
function edit(p){for(const k of ['id','name','cat','price','sale','desc','wood','fabric','color','status'])f.elements[k].value=p[k]||'';f.active.checked=String(p.active)==='1';f.sold.checked=p.status==='sold';if(p.status==='sold')f.status.value='';$('#del').hidden=false;$('#del').onclick=()=>ask(p);Catalog.splitSize(p.size).forEach((v,i)=>f.elements[['w','l','d'][i]].value=v);images=[...p.images];thumbs();tab('form')}
function draw(){const q=$('#find').value.trim().toLowerCase();
 $('#list').replaceChildren(...items.filter(p=>(p.name+' '+p.code).toLowerCase().includes(q)).map(p=>{const d=document.createElement('div'),acts=document.createElement('span'),on=String(p.active)==='1';d.className='item';
  const btn=(t,c,fn)=>{const x=document.createElement('button');x.type='button';x.textContent=t;x.className=c;x.onclick=fn;acts.append(x)};
  btn('تعديل','ghost',()=>edit(p));btn('حذف','danger',()=>ask(p));
  if(on){const v=document.createElement('a');v.href='product.html?id='+encodeURIComponent(p.id);v.target='_blank';v.textContent='عرض في الموقع';v.className='ghost';acts.append(v)}
  const pic=document.createElement(p.images[0]?'img':'i'),info=document.createElement('div'),title=document.createElement('b'),meta=document.createElement('small');
  if(p.images[0]){pic.src=p.images[0];pic.alt=''}title.textContent=p.name;meta.textContent=`${p.code} • ${p.cat} • ${Catalog.money(Catalog.pricing(p).current)}${p.status==='sold'?' • تم البيع':''}${on?'':' • مخفي'}`;info.append(title,meta);d.append(pic,info,acts);return d}))}
async function list(){items=await call('adminList');draw()}
$('#find').oninput=draw;
$('#passForm').onsubmit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));if(d.next!==d.again)return say('كلمتا المرور غير متطابقتين');
 try{token=(await call('changePassword',{current:d.current,next:d.next})).token;sessionStorage.setItem('wz-token',token);e.target.reset();say('تم تغيير كلمة المرور')}catch{}};
async function shrink(file){const im=await createImageBitmap(file),k=Math.min(1,1600/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/webp',.82).split(',')[1]}
$('#files').onchange=async e=>{const files=[...e.target.files].slice(0,8-images.length);busy=true;$('#save').disabled=true;let bad=0;
 for(const [i,file] of files.entries()){say(`جارٍ رفع ${i+1} من ${files.length}`);try{images.push((await call('upload',{image:await shrink(file)})).url);thumbs()}catch{bad++}}
 busy=false;$('#save').disabled=false;e.target.value='';say(bad?`تعذر رفع ${bad} صورة، اخترها مرة أخرى`:'تم رفع الصور')};
$('#login').onsubmit=async e=>{e.preventDefault();if(!API_URL)return say('الخدمة غير متاحة الآن');const b=e.submitter;b.disabled=true;say('جارٍ الدخول');
 try{token=(await api('login',Object.fromEntries(new FormData(e.target)))).token;sessionStorage.setItem('wz-token',token);e.target.reset();view(true);say('');await list()}catch(x){say(x.message)}b.disabled=false};
f.onsubmit=async e=>{e.preventDefault();if(busy)return;$('#save').disabled=true;say('جارٍ الحفظ');
 try{await call('saveProduct',{product:{...Object.fromEntries(new FormData(f)),active:f.active.checked,images,status:f.sold.checked?'sold':f.status.value,size:Catalog.joinSize([f.w.value,f.l.value,f.d.value])}});f.reset();say('تم الحفظ');await list();tab('products')}catch{}$('#save').disabled=false};
f.onreset=()=>{f.elements.id.value='';$('#del').hidden=true;images=[];thumbs()};
$('#out').onclick=async()=>{try{await call('logout')}catch{}sessionStorage.clear();token=null;view(false)};
if(token){view(true);list().catch(()=>{})}
