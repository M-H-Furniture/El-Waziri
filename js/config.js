// ضع هنا رابط Web App المنتهي بـ /exec (فارغ = منتجات تجريبية)
const API_URL='https://script.google.com/macros/s/AKfycbx2yA-sTEk5H3Uj8OIN0TryLX-8Zi1e9_RZXMeh4RMwzEIWRCtCbRd6q8jOjc1a9OXB/exec';
async function api(action,data={}){
 // text/plain يجعل الطلب بسيطًا فلا يحتاج preflight
 const r=await fetch(API_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action,...data})});
 const j=await r.json();if(!j.ok)throw Object.assign(new Error(j.error),{auth:j.auth});return j.data}
// تسوق حسب الغرفة: ضع صورة كل غرفة في assets/rooms واكتب مسارها في image
const ROOMS=[{title:'غرفة النوم',image:'',cats:['نوم']},{title:'المعيشة',image:'',cats:['ركنية','انتريه','مكتبة شاشة']},{title:'السفرة',image:'',cats:['سفرة','نيش','دنسوار']}];
// صفحة من نحن: اكتب المواعيد، وضع رابط موقعك الدقيق على خرائط جوجل
const ABOUT={address:'محافظة الأقصر - مركز إسنا - بجوار ميدان المحكمة',hours:'',mapLink:''};
