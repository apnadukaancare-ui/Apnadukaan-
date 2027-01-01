
<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#08744b">
<title>Apna Dukaan</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#f4f8f4;color:#18251e;font:15px system-ui,"Noto Sans Devanagari",sans-serif}
header{background:#08744b;color:white;padding:20px;border-radius:0 0 22px 22px}
.top{display:flex;justify-content:space-between;align-items:center;gap:10px}
.brand{font-size:24px;font-weight:800}
.btn{border:0;border-radius:10px;padding:11px 14px;background:#08744b;color:white;font:inherit;font-weight:700}
.light{background:#e7f4eb;color:#07583b}
main{max-width:950px;margin:auto;padding:14px}
.hero{background:#e7f4eb;padding:17px;border-radius:17px;margin:14px 0}
.hero h2{margin:0 0 5px}
.hero p{margin:0;color:#607168}
.address{margin-top:15px;background:#ffffff22;padding:12px;border-radius:13px}
.search{display:flex;gap:8px}
.search input{flex:1;min-width:0;padding:14px;border:1px solid #d5e2d8;border-radius:13px;font:inherit}
.chips{display:flex;overflow:auto;gap:8px;padding:8px 0}
.chip{white-space:nowrap;border:1px solid #d5e2d8;border-radius:22px;background:white;padding:10px 14px}
.chip.active{background:#08744b;color:white}
.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
.item{background:white;border:1px solid #dce7df;border-radius:15px;padding:11px;min-width:0}
.photo{width:100%;height:110px;object-fit:cover;border-radius:10px}
.emoji{height:110px;display:grid;place-items:center;background:#edf5ef;border-radius:10px;font-size:40px}
.muted{color:#69766e;font-size:13px}
.price{font-weight:750;color:#07583b}
.qty{width:85px;padding:9px;border:1px solid #d5e2d8;border-radius:8px;font:inherit}
.unit{padding:9px;border:1px solid #d5e2d8;border-radius:8px;background:white}
.bottom{position:sticky;bottom:7px;background:#064b34;color:white;padding:12px;border-radius:14px;margin-top:15px;display:flex;justify-content:space-between;align-items:center}
.modal{display:none;position:fixed;inset:0;background:#0008;align-items:end;z-index:5}
.modal.open{display:flex}
.sheet{background:white;border-radius:20px 20px 0 0;padding:18px;width:100%;max-height:90vh;overflow:auto}
.field{display:grid;gap:5px;margin:10px 0}
.field input,.field textarea{width:100%;padding:12px;border:1px solid #d5e2d8;border-radius:10px;font:inherit}
.field textarea{min-height:70px}
.cartline{padding:13px 0;border-bottom:1px solid #ddd}
.cart-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:10px}
.danger{background:#b42318;color:white}
.total{font-size:19px;font-weight:800;margin:18px 0}
.status{font-size:13px;color:#07583b;margin:8px 0}
@media(min-width:650px){
.grid{grid-template-columns:repeat(3,1fr)}
.modal{align-items:center}
.sheet{max-width:560px;border-radius:20px}
}
</style>
</head>
<body>

<header>
<div class="top">
<div>
<div class="brand">🛒 Apna Dukaan</div>
आपकी अपनी किराना दुकान
</div>
<button class="btn light" id="profileBtn">👤 मेरी जानकारी</button>
</div>
<div class="address">
<b>DELIVERY ADDRESS</b>
<div id="addr">पता जोड़ें</div>
</div>
</header>

<main>
<section class="hero">
<h2>रोजमर्रा का सामान, एक ही जगह</h2>
<p>हिंदी, English या Hinglish में सामान खोजें।</p>
</section>

<div id="ad"></div>
<div class="status" id="sync">सामान लोड हो रहा है...</div>

<div class="search">
<input id="q" placeholder="दूध, milk, doodh, आटा खोजें">
<button class="btn" id="clear">✕</button>
</div>

<h3>कैटेगरी चुनें <small id="count"></small></h3>
<div class="chips" id="cats"></div>

<h3 id="heading">सभी किराना सामान</h3>
<div class="grid" id="items"></div>

<div class="bottom">
<b id="total">0 सामान</b>
<button class="btn light" id="cartBtn">कार्ट देखें</button>
</div>
</main>

<div class="modal" id="profile">
<div class="sheet">
<h2>मेरी जानकारी</h2>
<div class="field">नाम<input id="name"></div>
<div class="field">मोबाइल<input id="phone" type="tel"></div>
<div class="field">WhatsApp<input id="wa" type="tel"></div>
<div class="field">Email<input id="email" type="email"></div>
<div class="field">पता<textarea id="address"></textarea></div>
<button class="btn" id="save">जानकारी सेव करें</button>
<button class="btn light" data-close="profile">बंद करें</button>
</div>
</div>

<div class="modal" id="cart">
<div class="sheet">
<h2>आपका कार्ट</h2>
<div id="lines"></div>
<div class="total" id="grandTotal">कुल कीमत: ₹0.00</div>
<div class="field">नोट<textarea id="note" placeholder="कोई विशेष जानकारी"></textarea></div>
<button class="btn" id="order">WhatsApp पर ऑर्डर भेजें</button>
<button class="btn light" data-close="cart">बंद करें</button>
</div>
</div>

<script type="module">
import{initializeApp}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import{getFirestore,collection,addDoc,serverTimestamp,onSnapshot,getDocs}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import{getAuth,signInAnonymously}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import{firebaseConfig}from"./firebase-config.js";

const $=id=>document.getElementById(id);

const categories=["सभी","अनाज और आटा","दाल और राजमा","तेल और घी","मसाले","रोजमर्रा की चीजें","सब्जियां","फल","नाश्ता और स्नैक्स","साबुन और पर्सनल केयर","घर की सफाई","अन्य घरेलू सामान"];

let db,uid,products=[],cart={},active="सभी",ready=false;

const raw=[
["चावल","Rice","अनाज और आटा","🍚"],
["गेहूं","Wheat","अनाज और आटा","🌾"],
["आटा","Wheat Flour","अनाज और आटा","🌾"],
["दूध","Milk","रोजमर्रा की चीजें","🥛"],
["आलू","Potato","सब्जियां","🥔"],
["प्याज","Onion","सब्जियां","🧅"]
];

const fallback=raw.map((p,i)=>({
id:"demo"+i,name:p[0],english:p[1],
category:p[2],emoji:p[3],active:true
}));

function safe(s){
return String(s??"").replace(/[&<>"']/g,c=>({
"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
}[c]));
}

function price(n){
return "₹"+Number(n||0).toFixed(2);
}

function norm(s){
return String(s||"").toLowerCase().normalize("NFKC").replace(/[^\p{L}\p{N}]+/gu," ").trim();
}

function isKg(p){
let u=String(p.priceUnit||"").toLowerCase();
if(u.includes("kg")||u.includes("किलो")||u.includes("kilo"))return true;
if(u.includes("piece")||u.includes("पीस"))return false;
return ["अनाज और आटा","दाल और राजमा"].includes(p.category);
}

function render(){
let q=norm($("q").value);

let list=products.filter(p=>
p.active!==false &&
(active==="सभी"||p.category===active) &&
norm([p.name,p.english,p.aliases].join(" ")).includes(q)
);

$("count").textContent=list.length+" सामान";
$("heading").textContent=active==="सभी"?"सभी किराना सामान":active;

$("items").innerHTML=list.map(p=>{
let kg=isKg(p);
let hasPrice=p.price!==undefined&&p.price!==null&&p.price!=="";

return `
<div class="item">
${p.imageUrl?
`<img class="photo" src="${safe(p.imageUrl)}" alt="${safe(p.name)}">`:
`<div class="emoji">${safe(p.emoji||"🛒")}</div>`}
<b>${safe(p.name)}</b>
<div class="muted">${safe(p.english)} · ${safe(p.category)}</div>
<p class="price">${hasPrice?price(p.price)+(kg?"/किलो":"/पीस"):"कीमत दुकान पर"}</p>
<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
<input class="qty" type="number" min="1" step="1" value="${kg?200:1}" data-qty="${safe(p.id)}">
${kg?`<select class="unit" data-unit="${safe(p.id)}"><option value="g">ग्राम</option><option value="kg">किलो</option></select>`:"<span>पीस</span>"}
<button class="btn light" data-add="${safe(p.id)}">+ जोड़ें</button>
</div>
</div>`;
}).join("")||"कोई सामान नहीं मिला";
}

function countCart(){
let n=Object.keys(cart).length;
$("total").textContent=n+" सामान";
}

function addProduct(id){
let p=products.find(x=>x.id===id);
if(!p)return;

let value=Number(document.querySelector(`[data-qty="${CSS.escape(id)}"]`).value);
let kg=isKg(p);
let unit=kg?document.querySelector(`[data-unit="${CSS.escape(id)}"]`).value:"piece";

if(!Number.isFinite(value)||value<=0){
alert("सही मात्रा डालें");return;
}

let qty=kg&&unit==="g"?value/1000:value;

if(p.stock!=null&&Number(p.stock)>0&&qty+(cart[id]?.qty||0)>Number(p.stock)){
alert("इतना स्टॉक उपलब्ध नहीं है");return;
}

cart[id]={qty:(cart[id]?.qty||0)+qty};
countCart();
alert("सामान कार्ट में जुड़ गया");
}

$("items").addEventListener("click",e=>{
let b=e.target.closest("[data-add]");
if(b)addProduct(b.dataset.add);
});

$("cats").innerHTML=categories.map(c=>
`<button class="chip ${c==="सभी"?"active":""}" data-cat="${safe(c)}">${safe(c)}</button>`
).join("");

$("cats").onclick=e=>{
let b=e.target.closest("[data-cat]");
if(!b)return;
active=b.dataset.cat;
document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("active",x===b));
render();
};

$("q").oninput=render;
$("clear").onclick=()=>{$("q").value="";render()};

function profileLoad(){
let p=JSON.parse(localStorage.getItem("apnaProfile")||"{}");
["name","phone","wa","email","address"].forEach(k=>$(k).value=p[k]||"");
$("addr").textContent=p.address||"पता जोड़ें";
}

$("profileBtn").onclick=()=>{
profileLoad();
$("profile").classList.add("open");
};

$("save").onclick=()=>{
localStorage.setItem("apnaProfile",JSON.stringify({
name:$("name").value,
phone:$("phone").value,
wa:$("wa").value,
email:$("email").value,
address:$("address").value
}));
profileLoad();
$("profile").classList.remove("open");
};

document.querySelectorAll("[data-close]").forEach(b=>{
b.onclick=()=>$(b.dataset.close).classList.remove("open");
});

function cartTotal(){
return Object.entries(cart).reduce((sum,[id,c])=>{
let p=products.find(x=>x.id===id);
if(!p)return sum;
return sum+Number(p.price||0)*c.qty;
},0);
}

function showCart(){
let ids=Object.keys(cart);
$("lines").innerHTML=ids.map(id=>{
let p=products.find(x=>x.id===id);
if(!p)return "";
let kg=isKg(p),qty=cart[id].qty;
let display=kg?qty*1000:qty;
let amount=Number(p.price||0)*qty;

return `
<div class="cartline">
<b>${safe(p.name)}</b>
<div class="muted">${kg?"कीमत प्रति किलो":"कीमत प्रति पीस"}</div>
<div class="price">${price(amount)}</div>
<div class="cart-actions">
<input class="qty" type="number" min="1" step="1" value="${display}" data-edit="${safe(id)}">
${kg?`<select class="unit" data-editunit="${safe(id)}"><option value="g">ग्राम</option><option value="kg">किलो</option></select>`:"<span>पीस</span>"}
<button class="btn" data-update="${safe(id)}">Update</button>
<button class="btn danger" data-remove="${safe(id)}">हटाएँ</button>
</div>
</div>`;
}).join("")||"कार्ट खाली है";

$("grandTotal").textContent="कुल कीमत: "+price(cartTotal());

document.querySelectorAll("[data-editunit]").forEach(s=>{
s.value="g";
});

$("cart").classList.add("open");
}

$("cartBtn").onclick=showCart;

$("lines").onclick=e=>{
let remove=e.target.closest("[data-remove]");
if(remove){
delete cart[remove.dataset.remove];
countCart();
showCart();
return;
}

let update=e.target.closest("[data-update]");
if(update){
let id=update.dataset.update;
let p=products.find(x=>x.id===id);
if(!p)return;

let v=Number(document.querySelector(`[data-edit="${CSS.escape(id)}"]`).value);
if(!Number.isFinite(v)||v<=0){
alert("सही मात्रा डालें");return;
}

let qty=isKg(p)?
v/(document.querySelector(`[data-editunit="${CSS.escape(id)}"]`).value==="g"?1000:1):v;

if(p.stock!=null&&Number(p.stock)>0&&qty>Number(p.stock)){
alert("इतना स्टॉक उपलब्ध नहीं है");return;
}

cart[id]={qty};
countCart();
showCart();
}
};

$("order").onclick=async()=>{
let p=JSON.parse(localStorage.getItem("apnaProfile")||"{}");
let selected=Object.keys(cart).map(id=>products.find(x=>x.id===id)).filter(Boolean);

if(!p.name||!p.phone||!p.address){
alert("पहले अपनी जानकारी में नाम, मोबाइल और पता सेव करें");
return;
}
if(!selected.length){
alert("पहले सामान जोड़ें");return;
}

let total=cartTotal();
let lines=selected.map(x=>{
let qty=cart[x.id].qty;
return `${x.name} - ${isKg(x)?qty*1000+" ग्राम":qty+" पीस"} - ${price(Number(x.price||0)*qty)}`;
});

let message=`Apna Dukaan Order
नाम: ${p.name}
मोबाइल: ${p.phone}
पता: ${p.address}

${lines.join("\n")}

कुल: ${price(total)}
नोट: ${$("note").value}`;

try{
if(db&&uid){
await addDoc(collection(db,"orders"),{
uid,customer:p,items:lines,total,
note:$("note").value,
status:"new",
createdAt:serverTimestamp()
});
}
}catch(e){
alert("ऑर्डर सेव नहीं हुआ: "+e.message);
return;
}

let number=String(p.wa||"").replace(/\D/g,"");
let url=number?
"https://wa.me/"+number+"?text="+encodeURIComponent(message):
"https://wa.me/?text="+encodeURIComponent(message);

window.open(url,"_blank");
};

async function startFirebase(){
const app=initializeApp(firebaseConfig);
db=getFirestore(app);
const auth=getAuth(app);
const cred=await signInAnonymously(auth);
uid=cred.user.uid;

onSnapshot(collection(db,"products"),snap=>{
let data=snap.docs.map(d=>({id:d.id,...d.data()}));
products=data.length?data.filter(p=>p.active!==false):fallback;
$("sync").textContent="✓ सामान और कीमत अपडेट हैं";
render();
countCart();
},e=>{
$("sync").textContent="सामान लोड नहीं हुआ: "+e.message;
});

onSnapshot(collection(db,"ads"),snap=>{
let ad=snap.docs.map(d=>d.data()).find(x=>x.active);
$("ad").innerHTML=ad?
(ad.imageUrl?
`<a href="${safe(ad.link||"#")}"><img style="width:100%;border-radius:15px" src="${safe(ad.imageUrl)}"></a>`:
`<div class="hero"><b>${safe(ad.title)}</b><p>${safe(ad.description||"")}</p></div>`):"";
});
}

profileLoad();
render();
countCart();

try{
await startFirebase();
}catch(e){
$("sync").textContent="Firebase कनेक्शन समस्या: "+e.message;
products=fallback;
render();
}
</script>
</body>
</html>
