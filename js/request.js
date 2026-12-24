const f=$('#req'),state=t=>$('#state').textContent=t;
f.cat.append(...categories.map(c=>new Option(c)));
async function shrink(file){const im=await createImageBitmap(file),k=Math.min(1,1400/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.82).split(',')[1]}
f.onsubmit=async e=>{e.preventDefault();if(!API_URL)return state('الإرسال غير متاح الآن، راسلنا على واتساب.');
 const b=f.querySelector('button');b.disabled=true;state('جارٍ الإرسال');
 try{const file=$('#photo').files[0],data=Object.fromEntries(new FormData(f));
  const {id}=await api('submitRequest',{...data,size:Catalog.joinSize([data.w,data.l,data.d]),image:file?await shrink(file):''});f.reset();state('وصل طلبك. رقم الطلب: '+id)}
 catch(x){state(x.message)}b.disabled=false};
