const products = [
 {id:1,type:"parfum",name:"Noir Élixir",gender:"Homme",price:6500,img:"https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=900&q=85"},
 {id:2,type:"parfum",name:"Velours Rose",gender:"Femme",price:7200,img:"https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=85"},
 {id:3,type:"watch",name:"Éclipse Gold",gender:"Homme",price:18500,img:"https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=85"},
 {id:4,type:"watch",name:"Luna Dorée",gender:"Femme",price:16900,img:"https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85"},
 {id:5,type:"parfum",name:"Ambre Privé",gender:"Homme",price:7900,img:"https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=85"},
 {id:6,type:"parfum",name:"Fleur Noire",gender:"Femme",price:6800,img:"https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85"},
 {id:7,type:"watch",name:"Maison Classic",gender:"Homme",price:22500,img:"https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=900&q=85"},
 {id:8,type:"watch",name:"Sélène",gender:"Femme",price:19900,img:"https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=900&q=85"}
];

let cart = JSON.parse(localStorage.getItem("veloria-cart") || "[]");
const money = n => new Intl.NumberFormat("fr-DZ").format(n) + " DA";

function renderProducts(filter="all"){
 const el=document.getElementById("products");
 const list=filter==="all"?products:products.filter(p=>p.type===filter);
 el.innerHTML=list.map(p=>`
 <article class="product">
   <div class="product-img"><img src="${p.img}" alt="${p.name}" loading="lazy"></div>
   <div class="product-info">
     <div class="product-type">${p.type==="parfum"?"Parfum":"Montre"} · ${p.gender}</div>
     <h3>${p.name}</h3>
     <div class="product-price">${money(p.price)}</div>
   </div>
   <button class="add" aria-label="Ajouter ${p.name}" onclick="addToCart(${p.id})">+</button>
 </article>`).join("");
}
function addToCart(id){
 const item=products.find(p=>p.id===id);
 const existing=cart.find(x=>x.id===id);
 if(existing) existing.qty++; else cart.push({...item,qty:1});
 save(); openCart();
}
function removeFromCart(id){cart=cart.filter(x=>x.id!==id);save();}
function save(){localStorage.setItem("veloria-cart",JSON.stringify(cart));renderCart();}
function renderCart(){
 const items=document.getElementById("cartItems");
 document.getElementById("cartCount").textContent=cart.reduce((a,x)=>a+x.qty,0);
 if(!cart.length){items.innerHTML='<div style="padding:45px 0;color:#777;text-align:center">Votre panier est vide.</div>'}
 else items.innerHTML=cart.map(x=>`<div class="cart-row"><div><h4>${x.name}</h4><small>${x.gender} · ${money(x.price)} · x${x.qty}</small></div><button class="remove" onclick="removeFromCart(${x.id})">Retirer</button></div>`).join("");
 document.getElementById("cartTotal").textContent=money(cart.reduce((a,x)=>a+x.price*x.qty,0));
}
function openCart(){document.getElementById("cart").classList.add("open");document.getElementById("backdrop").classList.add("show")}
function closeCart(){document.getElementById("cart").classList.remove("open");document.getElementById("backdrop").classList.remove("show")}
document.getElementById("cartBtn").onclick=openCart;
document.getElementById("closeCart").onclick=closeCart;
document.getElementById("backdrop").onclick=closeCart;
document.querySelectorAll(".filter").forEach(b=>b.onclick=()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderProducts(b.dataset.filter)});
document.getElementById("checkout").onclick=()=>{
 if(!cart.length){alert("Votre panier est vide.");return;}
 const text=cart.map(x=>`${x.name} x${x.qty} — ${money(x.price*x.qty)}`).join("\n");
 const total=money(cart.reduce((a,x)=>a+x.price*x.qty,0));
 alert("Commande préparée !\n\n"+text+"\n\nTotal : "+total+"\n\nDans la prochaine version, ce bouton pourra ouvrir directement WhatsApp avec la commande.");
};
renderProducts();renderCart();