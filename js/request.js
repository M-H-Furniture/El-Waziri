const f=$('#req');
f.cat.append(...categories.map(c=>new Option(c)));
// التطويل (ـ) يقرّب النقطتين من مستوى واحد داخل واتساب
function compose(d){
 const line=(label,value,unit='')=>value?.trim()?`${label}\t: ${value.trim()}${unit}`:'';
 const block=(title,lines)=>{const l=lines.filter(Boolean);return l.length?[title,...l].join('\n'):''};
 let n=0;const section=(title,lines)=>lines.some(Boolean)?block(`${++n}. ${title} :`,lines):'';
 return ['السلام عليكم ورحمة الله وبركاته،','أرغب في تنفيذ التصميم بالمواصفات والتفاصيل التالية :',
  section('بيانات العميل',[line('الاســــــــم',d.name),line('رقم الهاتف',d.phone)]),
  section('تفاصيل التصميم',[line('القســـم',d.cat),line('العرض',d.w,' سم'),line('الطــول',d.l,' سم'),line('العمــق',d.d,' سم')]),
  section('المواصفات المطلوبة',[line('اللــون',d.color),line('التفاصيل',d.details)]),
  'أرجو التواصل معي لمناقشة تفاصيل التصميم وتأكيد إمكانية التنفيذ والتكلفة النهائية.','شكرًا لكم 🌹.'].filter(Boolean).join('\n\n');
}
f.onsubmit=e=>{e.preventDefault();location.href='https://api.whatsapp.com/send?phone=201114010151&text='+encodeURIComponent(compose(Object.fromEntries(new FormData(f))))};
