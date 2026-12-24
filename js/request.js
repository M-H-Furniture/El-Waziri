const f=$('#req');
f.cat.append(...categories.map(c=>new Option(c)));
f.onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f)),size=Catalog.joinSize([d.w,d.l,d.d]);
 location.href=wa(['طلب تصميم خاص',`الاسم: ${d.name}`,`الهاتف: ${d.phone}`,`القسم: ${d.cat}`,size&&`المقاسات: ${size}`,`التفاصيل: ${d.details}`].filter(Boolean).join('\n'))};
