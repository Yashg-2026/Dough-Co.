const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const svg=b=>`<svg viewBox="0 0 120 120" aria-hidden="true"><g stroke="#1E2A5A" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${b}</g></svg>`;
const ART={
Cakes:svg(`<rect x="20" y="74" width="80" height="22" rx="5" fill="#5B3A29"/><rect x="20" y="54" width="80" height="20" fill="#F7E7A9"/><rect x="20" y="34" width="80" height="20" rx="5" fill="#5B3A29"/><path d="M20 40q10 14 20 0t20 0 20 0 20 0" fill="#fff"/><circle cx="60" cy="25" r="7" fill="#C8372D"/>`),
Pastries:svg(`<path d="M18 88H102V60L18 40Z" fill="#F2A7A0"/><path d="M18 56L102 70M18 70L102 80" fill="none"/><circle cx="34" cy="36" r="6" fill="#C8372D"/>`),
Breads:svg(`<path d="M22 88V60Q22 32 60 32T98 60V88Z" fill="#C98A4B"/><path d="M42 48l9 17M60 44l9 19M78 48l8 15" fill="none"/>`),
Cookies:svg(`<circle cx="60" cy="60" r="36" fill="#E0A35E"/><g fill="#5B3A29" stroke="none"><circle cx="46" cy="48" r="5"/><circle cx="72" cy="46" r="4"/><circle cx="62" cy="68" r="5"/><circle cx="82" cy="70" r="4"/><circle cx="44" cy="76" r="4"/></g>`),
Patties:svg(`<path d="M18 86Q18 36 60 36T102 86Z" fill="#E0A35E"/><path d="M30 86v-7M42 86v-7M54 86v-7M66 86v-7M78 86v-7M90 86v-7" fill="none"/>`)};
const TINT={Cakes:"#FAD4CF",Pastries:"#DDE3F7",Breads:"#F7E7A9",Cookies:"#F9DDB4",Patties:"#D9EBD3"};
const M=MENU.map(([c,n,s,p,d,star,img],i)=>({i,c,n,s,p,d,star,img}));
const f12=h=>`${(h+11)%12+1}:00 ${h<12||h===24?"AM":"PM"}`;
const ist=()=>new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Kolkata"}));
const isOpen=()=>{const h=ist().getHours();return h>=SITE.open&&h<SITE.close};
const wa=t=>`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t)}`;
const tile=(c,img,alt)=>`<div class="tile" style="background:${TINT[c]||TINT.Breads}">${img?`<img src="${img}" alt="${alt}" loading="lazy">`:ART[c]||ART.Breads}</div>`;
const card=(m,ctl="")=>`<article class="item">${tile(m.c,m.img,m.n)}<div class="ib"><h3>${m.n}</h3><p class="d">${m.d}</p><div class="row"><span class="price">₹${m.p}<small> / ${m.s}</small></span>${ctl}</div></div></article>`;

/* header, footer, floating button */
const PAGES=[["index","Home"],["about","About us"],["menu","Menu"],["gallery","Gallery"],["custom-cakes","Custom cakes"],["contact","Contact"]];
const cur=document.body.dataset.page;
$("#top").innerHTML=`<a class="skip" href="#main">Skip to content</a><header class="top"><div class="wrap bar"><a class="logo" href="index.html">Dough &amp; Co.</a><nav id="nav" aria-label="Main">${PAGES.map(([p,t])=>`<a href="${p}.html"${p===cur?' aria-current="page"':""}>${t}</a>`).join("")}</nav><a class="btn" data-wa-link href="#">Order on WhatsApp</a><button class="burger" aria-label="Menu" aria-expanded="false" aria-controls="nav">☰</button></div></header>`;
$("#foot").innerHTML=`<div class="wrap fg"><div><p class="logo">Dough &amp; Co.</p><p>${SITE.address}</p><p>Open daily, ${f12(SITE.open)} – ${f12(SITE.close)}</p>${SITE.phone?`<p><a href="tel:${SITE.phone.replace(/\s/g,"")}">${SITE.phone}</a></p>`:""}${SITE.email?`<p><a href="mailto:${SITE.email}">${SITE.email}</a></p>`:""}</div><nav class="fn" aria-label="Footer">${PAGES.map(([p,t])=>`<a href="${p}.html">${t}</a>`).join("")}</nav><div><p>Home delivery within ${SITE.deliveryKm} km.</p><p><a data-wa-link href="#">Order on WhatsApp</a></p>${SITE.fssai?`<p>FSSAI Lic. No. ${SITE.fssai}</p>`:""}</div></div><p class="wrap copy">© ${new Date().getFullYear()} Dough &amp; Co.</p>`;
document.body.insertAdjacentHTML("beforeend",`<a class="btn fab" data-wa-link href="#">Order on WhatsApp</a>`);


$$("[data-b]").forEach(e=>{const k=e.dataset.b;e.textContent=k==="hours"?`${f12(SITE.open)} – ${f12(SITE.close)}`:k==="status"?(isOpen()?`Open now, until ${f12(SITE.close)}`:`Closed now, opens at ${f12(SITE.open)}`):SITE[k]});
$$("[data-if]").forEach(e=>{if(!SITE[e.dataset.if])e.hidden=true});
$$("[data-tel]").forEach(a=>a.href="tel:"+SITE.phone.replace(/\s/g,""));
$$("[data-map]").forEach(a=>a.href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(SITE.address));
$$("[data-wa-link]").forEach(a=>{a.href=wa(a.dataset.msg||`Hello ${SITE.name}! I'd like to place an order.`);a.target="_blank";a.rel="noopener"});
$(".burger").onclick=e=>{const o=$("#nav").classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",o)};

/* home: bestsellers */
const st=$("#stars");if(st)st.innerHTML=M.filter(m=>m.star).map(m=>card(m)).join("");

/* menu: filters + WhatsApp order basket */
const mg=$("#menu");
if(mg){
  const cart={};
  const qty=m=>`<div class="qty"><button data-i="${m.i}" data-d="-1" aria-label="Remove one ${m.n}">−</button><output id="q${m.i}">${cart[m.i]||0}</output><button data-i="${m.i}" data-d="1" aria-label="Add one ${m.n}">+</button></div>`;
  const draw=c=>{mg.innerHTML=M.filter(m=>c==="All"||m.c===c).map(m=>card(m,qty(m))).join("")};
  const sync=()=>{
    const L=M.filter(m=>cart[m.i]),n=L.reduce((a,m)=>a+cart[m.i],0),t=L.reduce((a,m)=>a+cart[m.i]*m.p,0);
    $("#cart").hidden=!n;document.body.classList.toggle("hascart",n>0);
    $("#cn").textContent=`${n} item${n>1?"s":""} · ₹${t}`;
    $("#cmin").textContent=t<SITE.minOrder?`Minimum for home delivery: ₹${SITE.minOrder}`:"";
    $("#csend").href=wa(`Hello ${SITE.name}! I'd like to order:\n`+L.map(m=>`• ${cart[m.i]} × ${m.n} (${m.s}) – ₹${cart[m.i]*m.p}`).join("\n")+`\n\nTotal: ₹${t}\nHome delivery or pickup: \nName: \nAddress: `);
  };
  $("#chips").innerHTML=["All",...new Set(M.map(m=>m.c))].map((c,i)=>`<button class="chip" aria-pressed="${i===0}" data-c="${c}">${c}</button>`).join("");
  $("#chips").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;$$(".chip").forEach(x=>x.setAttribute("aria-pressed",x===b));draw(b.dataset.c)};
  mg.onclick=e=>{const b=e.target.closest("button[data-d]");if(!b)return;const i=+b.dataset.i;cart[i]=Math.max(0,(cart[i]||0)+Number(b.dataset.d));$("#q"+i).textContent=cart[i];sync()};
  draw("All");
}

/* gallery */
const gl=$("#gal");
if(gl)gl.innerHTML=(GALLERY.length?GALLERY.map(g=>({c:"Breads",img:g.src,n:g.alt})):M).map(m=>`<figure class="g">${tile(m.c,m.img,m.n)}<figcaption>${m.n}</figcaption></figure>`).join("");

/* forms -> pre-filled WhatsApp message */
const today=new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Kolkata"});
$$("input[type=date]").forEach(i=>i.min=today);
$$("form[data-wa]").forEach(f=>f.addEventListener("submit",e=>{
  e.preventDefault();const L=[f.dataset.wa];
  [...f.elements].forEach(x=>{if(!x.name)return;const v=x.type==="checkbox"?(x.checked?"Yes":""):x.value.trim();if(v)L.push(`${x.dataset.l||x.name}: ${v}`)});
  window.open(wa(L.join("\n")),"_blank","noopener");
}));