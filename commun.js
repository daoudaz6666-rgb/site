/* =========================================================
   ONE OFF SNEAKER — ce qui est commun à toutes les pages :
   en-tête, pied de page, panier, WhatsApp, cartes produit.
   ========================================================= */

/* ---------- À PERSONNALISER ---------- */
const WHATSAPP = "22665350291";   // numéro WhatsApp, indicatif sans "+"
const SHOP = "ONE OFF SNEAKER";
const TIKTOK = "oneoffsneakers_1";
const SNAPCHAT = "justinbembamba";
const ADRESSE = "Votre adresse ici, Ville";
const HORAIRES = "Lun – Sam : 8 h – 20 h";
const CATS = ["Sneakers","Running","Mocassins","Sandales","Boots","Talons"];

/* ---------- petits outils ---------- */
document.documentElement.classList.add("js");
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const fcfa = n => n.toLocaleString("fr-FR").replace(/\s/g," ") + " FCFA";
const priceHTML = p => p.price ? `${fcfa(p.price)}${p.old?`<s>${fcfa(p.old)}</s>`:""}` : "Prix sur demande";
const title = p => `${p.brand==="Autres"?"":p.brand+" "}${p.model}`;
const byId = id => PRODUCTS.find(p=>p.id===id);
const productUrl = p => `produit.html?id=${p.id}`;
const BRANDS = [...new Set(PRODUCTS.map(p=>p.brand))].sort((a,b)=>a==="Autres"?1:b==="Autres"?-1:a.localeCompare(b));
const ARROW = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
const WA_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>`;
const waLink = txt => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(txt)}`;
const WA_HELLO = waLink(`Bonjour ${SHOP}, j'ai une question.`);
const PHONE = "+" + WHATSAPP.replace(/(\d{3})(\d{2})(\d{2})(\d{2})(\d{2})/,"$1 $2 $3 $4 $5");

/* ---------- carte produit (boutique, accueil, fiche) ---------- */
function card(p, i=0){
  const [a,b] = p.images;
  return `<a class="card rv" style="--d:${(i%4)*0.06}s" href="${productUrl(p)}">
    <div class="photo ${p.fit==="contain"?"contain":""}" ${p.bg?`style="background:${p.bg}"`:""}>
      ${p.badge?`<span class="badge">${p.badge}</span>`:""}
      <img src="${a}" alt="${title(p)} ${p.color}" loading="lazy">
      ${b?`<img class="alt" src="${b}" alt="" loading="lazy">`:""}
      ${p.images.length>1?`<span class="nb-photos">${p.images.length} photos</span>`:""}
    </div>
    <div class="body">
      <span class="b">${p.brand}</span>
      <h3>${p.model}</h3>
      <div class="color">${p.color}</div>
      <div class="row"><div class="price ${p.price?"":"ask"}">${priceHTML(p)}</div><span class="go">${ARROW}</span></div>
    </div>
  </a>`;
}

/* ---------- en-tête, pied de page, panier (injectés dans chaque page) ---------- */
const PAGE = document.body.dataset.page;
const NAV = [["index.html","Accueil","accueil"],["boutique.html","Boutique","boutique"],["contact.html","Contact","contact"]];

document.body.insertAdjacentHTML("afterbegin", `
<div class="announce">Livraison <b>24 h</b> en ville · Paiement <b>à la livraison</b> · Échange sous <b>7 jours</b></div>
<header class="header" id="header"><div class="wrap">
  <a href="index.html" class="brand"><img src="images/boutique/logo-one-off.png" alt="Logo ONE OFF SNEAKER"><b>ONE OFF <span>SNEAKER</span></b></a>
  <ul class="menu" id="menu">${NAV.map(([h,t,k])=>`<li><a href="${h}" class="${PAGE===k||(PAGE==="produit"&&k==="boutique")?"on":""}">${t}</a></li>`).join("")}</ul>
  <div class="h-actions">
    <button class="cart-btn" id="openCart"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg><span class="lbl">Panier</span><span class="cart-count" id="count">0</span></button>
    <button class="burger" id="burger" aria-label="Menu"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  </div>
</div></header>`);

document.body.insertAdjacentHTML("beforeend", `
<footer class="footer">
  <div class="foot-cta"><div class="wrap"><p>Prêt à trouver <span>ta paire</span> ?</p><a class="btn btn-wa" href="${WA_HELLO}" target="_blank" rel="noopener">${WA_ICON} Commander sur WhatsApp</a></div></div>
  <div class="wrap foot-grid">
    <div class="foot-brand"><img src="images/boutique/logo-one-off.png" alt="ONE OFF SNEAKER"><p>Sneakers, running, mocassins, sandales et boots des plus grandes marques.</p></div>
    <div><h4>Boutique</h4><ul>${CATS.map(c=>`<li><a href="boutique.html?cat=${encodeURIComponent(c)}">${c}</a></li>`).join("")}</ul></div>
    <div><h4>Aide</h4><ul><li><a href="contact.html">Contact</a></li><li>Livraison 24 h en ville</li><li>48 à 72 h dans le pays</li><li>Paiement à la livraison</li><li>Échange sous 7 jours</li></ul></div>
    <div><h4>Nous suivre</h4><ul><li><a href="${WA_HELLO}" target="_blank" rel="noopener">WhatsApp : ${PHONE}</a></li><li><a href="https://www.tiktok.com/@${TIKTOK}" target="_blank" rel="noopener">TikTok : @${TIKTOK}</a></li><li><a href="https://www.snapchat.com/add/${SNAPCHAT}" target="_blank" rel="noopener">Snapchat : @${SNAPCHAT}</a></li></ul></div>
  </div>
  <div class="foot-bottom"><div class="wrap"><span>© ${new Date().getFullYear()} ONE OFF SNEAKER — Tous droits réservés</span><span>Livraison partout dans le pays</span></div></div>
</footer>
<div class="overlay" id="overlay"></div>
<aside class="drawer" id="drawer" aria-label="Panier">
  <header><h3>Votre panier</h3><button id="closeCart" aria-label="Fermer"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button></header>
  <div class="items" id="items"></div>
  <div class="foot">
    <div class="total"><span>Total</span><span id="total">0 FCFA</span></div>
    <div class="note" id="note"></div>
    <button class="btn btn-wa btn-block" id="checkout">${WA_ICON} Commander sur WhatsApp</button>
  </div>
</aside>
<div class="toast" id="toast"></div>`);

/* ---------- panier ---------- */
let cart = JSON.parse(localStorage.getItem("cart-one-off")||"[]").filter(l=>byId(l.id));
const saveCart = ()=>localStorage.setItem("cart-one-off", JSON.stringify(cart));
function addToCart(id, size){
  const line = cart.find(l=>l.id===id && l.size===size);
  line ? line.qty++ : cart.push({id,size,qty:1});
  saveCart(); renderCart(); toast("Ajouté au panier ✓");
  const c=$("#count"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
}
function renderCart(){
  $("#count").textContent = cart.reduce((n,l)=>n+l.qty,0);
  $("#total").textContent = fcfa(cart.reduce((s,l)=>s+byId(l.id).price*l.qty,0));
  $("#note").textContent = cart.some(l=>!byId(l.id).price) ? "Certains prix seront confirmés sur WhatsApp." : "";
  if(!cart.length){ $("#items").innerHTML = `<p class="empty">Votre panier est vide.</p>`; return; }
  $("#items").innerHTML = cart.map((l,i)=>{
    const p = byId(l.id);
    return `<div class="item"><a href="${productUrl(p)}"><img src="${p.images[0]}" alt=""></a>
      <div><b>${title(p)}</b><br><small>${p.color} · Pointure ${l.size}</small>
        <div class="qty"><button data-i="${i}" data-d="-1" aria-label="Moins">−</button>${l.qty}<button data-i="${i}" data-d="1" aria-label="Plus">+</button></div></div>
      <b style="font-size:13px">${p.price?fcfa(p.price*l.qty):"Sur demande"}</b></div>`;
  }).join("");
}
$("#items").addEventListener("click", e=>{
  const b=e.target.closest("button[data-i]"); if(!b) return;
  const l=cart[b.dataset.i]; l.qty += +b.dataset.d;
  if(l.qty<=0) cart.splice(b.dataset.i,1);
  saveCart(); renderCart();
});
function sendWhatsApp(lines){
  let msg = `Bonjour ${SHOP} 👋, je souhaite commander :\n\n`, sum = 0, unpriced = false;
  lines.forEach(l=>{ const p=byId(l.id); sum+=p.price*l.qty; if(!p.price) unpriced=true;
    msg += `• ${title(p)} — ${p.color} — pointure ${l.size} × ${l.qty}${p.price?` = ${fcfa(p.price*l.qty)}`:" (prix à confirmer)"}\n`; });
  if(sum) msg += `\nTotal : ${fcfa(sum)}${unpriced?" + articles à confirmer":""}`;
  msg += `\n\nNom :\nAdresse de livraison :`;
  open(waLink(msg), "_blank");
}
$("#checkout").onclick = ()=> cart.length ? sendWhatsApp(cart) : toast("Votre panier est vide");

function drawer(open){
  $("#drawer").classList.toggle("open",open); $("#overlay").classList.toggle("open",open);
  document.body.classList.toggle("lock",open);
}
$("#openCart").onclick = ()=>drawer(true);
$("#closeCart").onclick = $("#overlay").onclick = ()=>drawer(false);
addEventListener("keydown", e=>{ if(e.key==="Escape") drawer(false); });

/* ---------- divers ---------- */
let tt;
function toast(t){ const el=$("#toast"); el.textContent=t; el.classList.add("show"); clearTimeout(tt); tt=setTimeout(()=>el.classList.remove("show"),2200); }
$("#burger").onclick = ()=>$("#menu").classList.toggle("open");
addEventListener("scroll", ()=>$("#header").classList.toggle("scrolled", scrollY>10), {passive:true});

/* apparition douce des éléments .rv quand ils arrivent à l'écran */
const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } }), {threshold:0.1});
function watch(root=document){ root.querySelectorAll(".rv:not(.in)").forEach(el=>io.observe(el)); }

/* ---------- vue 360° : glisser pour tourner, sinon tourne seule ---------- */
function makeSpin(el, spin){
  const N = spin.frames, src = i => `${spin.dir}/${String(i+1).padStart(2,"0")}.jpg`;
  for(let i=0;i<N;i++){ const im = new Image(); im.src = src(i); }
  el.innerHTML = `<div class="spin"><img src="${src(0)}" alt="Vue 360°" draggable="false"><div class="spin-hint">↔ Glissez pour faire tourner</div></div>`;
  const box = el.querySelector(".spin"), img = box.querySelector("img");
  let f = 0, drag = false, x0 = 0, f0 = 0, idleUntil = 0, acc = 0, last = performance.now();
  const show = n => { const k = ((Math.round(n) % N) + N) % N; if(k !== f){ f = k; img.src = src(k); } };
  box.addEventListener("pointerdown", e => { drag = true; x0 = e.clientX; f0 = f; box.classList.add("touched"); box.setPointerCapture(e.pointerId); });
  box.addEventListener("pointermove", e => { if(drag) show(f0 - (e.clientX - x0) / (box.clientWidth / N) * 0.8); });
  const end = () => { drag = false; idleUntil = performance.now() + 2500; };
  box.addEventListener("pointerup", end); box.addEventListener("pointercancel", end);
  (function tick(now){
    if(!box.isConnected) return;
    if(!drag && now > idleUntil){ acc += (now - last) / 75; if(acc >= 1){ show(f + Math.floor(acc)); acc %= 1; } }
    last = now; requestAnimationFrame(tick);
  })(last);
}

renderCart();
