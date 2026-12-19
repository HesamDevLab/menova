const products = {
 cold:[
  {id:'c1',name:'آیس لاته وانیل',en:'ICED VANILLA LATTE',desc:'اسپرسو دوبل، شیر خنک و سیروپ وانیل طبیعی.',price:145000,tag:'پرفروش',img:'iced-latte.jpg'},
  {id:'c2',name:'آیس آمریکانو',en:'ICED AMERICANO',desc:'اسپرسوی تازه با آب خنک و یخ شفاف.',price:110000,tag:'کلاسیک',img:'berry-mojito.jpg'},
  {id:'c3',name:'موکا فراپه',en:'MOCHA FRAPPE',desc:'قهوه، شکلات تلخ و بافتی خنک و خامه‌ای.',price:165000,tag:'NOIR PICK',img:'mocha-frappe.jpg'},
  {id:'c4',name:'لیموناد رز',en:'ROSE LEMONADE',desc:'لیمو تازه، عصاره رز و کمی شیرینی دلنشین.',price:125000,tag:'تازه و ترش',img:'blue-citrus.jpg'},
  {id:'c5',name:'ماچا آیس',en:'ICED MATCHA',desc:'ماچای ژاپنی با شیر سرد و طعمی لطیف.',price:175000,tag:'خاص',img:'matcha-ice.jpg'},
  {id:'c6',name:'فراپه کارامل',en:'CARAMEL FRAPPE',desc:'قهوه خنک، کارامل نمکی و فوم شیر.',price:160000,tag:'محبوب',img:'caramel-frappe.jpg'}
 ],
 hot:[
  {id:'h1',name:'اسپرسو دوبل',en:'DOUBLE ESPRESSO',desc:'شات دبل با کرمای غلیظ و عطر ماندگار.',price:95000,tag:'کلاسیک',img:'espresso.jpg'},
  {id:'h2',name:'کاپوچینو',en:'CAPPUCCINO',desc:'اسپرسو، شیر بخار داده و فوم لطیف.',price:135000,tag:'پرفروش',img:'cappuccino.jpg'},
  {id:'h3',name:'لاته آرت',en:'LATTE ART',desc:'ترکیب متعادل اسپرسو و شیر با لاته‌آرت روز.',price:145000,tag:'NOIR PICK',img:'latte-art.jpg'},
  {id:'h4',name:'موکا تلخ',en:'DARK MOCHA',desc:'شکلات تلخ، اسپرسو و شیر گرم.',price:155000,tag:'شکلاتی',img:'dark-mocha.jpg'},
  {id:'h5',name:'هات چاکلت',en:'HOT CHOCOLATE',desc:'شکلات واقعی با شیر گرم و فوم ابریشمی.',price:140000,tag:'بدون قهوه',img:'hot-chocolate.jpg'},
  {id:'h6',name:'چای ماسالا',en:'MASALA CHAI',desc:'چای سیاه و ادویه‌های معطر با شیر.',price:125000,tag:'معطر',img:'masala-chai.jpg'}
 ],
 dessert:[
  {id:'d1',name:'چیزکیک نیویورکی',en:'NEW YORK CHEESECAKE',desc:'بافت لطیف پنیر خامه‌ای با پایه بیسکویتی.',price:185000,tag:'محبوب',img:'cheesecake.jpg'},
  {id:'d2',name:'براونی شکلاتی',en:'CHOCOLATE BROWNIE',desc:'براونی گرم با شکلات تلخ و مغز گردو.',price:155000,tag:'شکلاتی',img:'brownie.jpg'},
  {id:'d3',name:'تیرامیسو',en:'TIRAMISU',desc:'لایه‌های لطیف ماسکارپونه و قهوه.',price:195000,tag:'NOIR PICK',img:'tiramisu.jpg'},
  {id:'d4',name:'کیک هویج',en:'CARROT CAKE',desc:'کیک ادویه‌ای هویج با کرم پنیر.',price:165000,tag:'خانگی',img:'carrot-cake.jpg'},
  {id:'d5',name:'کوکی دبل چاکلت',en:'DOUBLE CHOC COOKIE',desc:'کوکی نرم با تکه‌های شکلات فراوان.',price:85000,tag:'تازه پخت',img:'cookie.jpg'},
  {id:'d6',name:'کروسان کره‌ای',en:'BUTTER CROISSANT',desc:'لایه‌لایه، ترد و تهیه‌شده با کره.',price:115000,tag:'فرانسوی',img:'croissant.jpg'}
 ]
};
const allProducts=[...products.cold,...products.hot,...products.dessert];
const fmt=n=>new Intl.NumberFormat('fa-IR').format(n)+' تومان';
const cart=JSON.parse(localStorage.getItem('noirCart')||'{}');
const pageNames=['home','cold','hot','dessert','about'];
function showPage(name){document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id==='page-'+name));document.querySelectorAll('[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===name));window.scrollTo({top:0,behavior:'smooth'});closeCart();}
document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
function renderProducts(){Object.entries(products).forEach(([key,list])=>{const el=document.getElementById(key+'Products');el.innerHTML=list.map(p=>`<article class="product-card"><div class="product-image"><img loading="lazy" src="assets/${p.img}" alt="${p.name}"><span class="product-tag">${p.tag}</span></div><div class="product-info"><div class="product-title"><h3>${p.name}</h3><span>${p.en}</span></div><p>${p.desc}</p><div class="product-bottom"><span class="price">${fmt(p.price)}</span><button class="add-btn" data-add="${p.id}">＋ افزودن</button></div></div></article>`).join('');});}
function save(){localStorage.setItem('noirCart',JSON.stringify(cart));renderCart();}
function add(id){cart[id]=(cart[id]||0)+1;save();const btn=document.querySelector(`[data-add="${id}"]`);if(btn){btn.classList.add('added');btn.textContent='✓ اضافه شد';setTimeout(()=>{btn.classList.remove('added');btn.textContent='＋ افزودن'},900)}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(b)add(b.dataset.add);});
function renderCart(){const entries=Object.entries(cart).filter(([id,q])=>q>0);const count=entries.reduce((s,[id,q])=>s+q,0);const sum=entries.reduce((s,[id,q])=>s+allProducts.find(p=>p.id===id).price*q,0);document.getElementById('cartCount').textContent=new Intl.NumberFormat('fa-IR').format(count);document.getElementById('mobileCartCount').textContent=new Intl.NumberFormat('fa-IR').format(count);document.getElementById('subtotal').textContent=fmt(sum);document.getElementById('total').textContent=fmt(sum);document.getElementById('cartItems').innerHTML=entries.map(([id,q])=>{const p=allProducts.find(x=>x.id===id);return `<div class="cart-item"><div><h4>${p.name}</h4><small>${fmt(p.price*q)}</small><div class="qty"><button data-qty="${id}" data-delta="-1">−</button><b>${new Intl.NumberFormat('fa-IR').format(q)}</b><button data-qty="${id}" data-delta="1">＋</button><button class="remove" data-remove="${id}">حذف</button></div></div></div>`}).join('');document.getElementById('cartEmpty').style.display=entries.length?'none':'block';document.getElementById('cartSummary').style.display=entries.length?'block':'none';}
document.addEventListener('click',e=>{const q=e.target.closest('[data-qty]');const r=e.target.closest('[data-remove]');if(q){const id=q.dataset.qty;cart[id]+=Number(q.dataset.delta);if(cart[id]<=0)delete cart[id];save()}if(r){delete cart[r.dataset.remove];save()}});
const drawer=document.getElementById('cartDrawer'),back=document.getElementById('cartBackdrop');
function openCart(){drawer.classList.add('open');back.classList.add('show')}function closeCart(){drawer.classList.remove('open');back.classList.remove('show')}
document.getElementById('openCart').onclick=openCart;document.getElementById('mobileCart').onclick=openCart;document.getElementById('closeCart').onclick=closeCart;back.onclick=closeCart;
const modal=document.getElementById('checkoutModal');
document.getElementById('checkoutBtn').onclick=()=>{const entries=Object.entries(cart).filter(([id,q])=>q>0);if(!entries.length)return;document.getElementById('invoiceLines').innerHTML=entries.map(([id,q])=>{const p=allProducts.find(x=>x.id===id);return `<div class="invoice-line"><span>${p.name} × ${new Intl.NumberFormat('fa-IR').format(q)}</span><b>${fmt(p.price*q)}</b></div>`}).join('');const total=entries.reduce((s,[id,q])=>s+allProducts.find(p=>p.id===id).price*q,0);document.getElementById('invoiceTotal').textContent=fmt(total);modal.classList.add('show')};
function finish(){modal.classList.remove('show');Object.keys(cart).forEach(k=>delete cart[k]);save();closeCart()}
document.getElementById('closeModal').onclick=()=>modal.classList.remove('show');document.getElementById('finishOrder').onclick=finish;modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.remove('show')});
renderProducts();renderCart();

// Live motion effects
const motionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('revealed');motionObserver.unobserve(entry.target);}
}),{threshold:.08});
function observeMotion(){
  document.querySelectorAll('.product-card,.category-card,.menu-banner,.about-values article,.contact-line,.quick-about-copy,.about-photo').forEach(el=>{
    el.classList.add('reveal');motionObserver.observe(el);
  });
}
observeMotion();
document.addEventListener('click',e=>{
  const target=e.target.closest('button');
  if(!target)return;
  const r=document.createElement('span');r.className='click-ripple';
  const box=target.getBoundingClientRect();r.style.left=(e.clientX-box.left)+'px';r.style.top=(e.clientY-box.top)+'px';
  target.appendChild(r);setTimeout(()=>r.remove(),650);
});
document.addEventListener('mousemove',e=>{
  document.documentElement.style.setProperty('--pointer-x',e.clientX+'px');
  document.documentElement.style.setProperty('--pointer-y',e.clientY+'px');
});
const particleLayer=document.createElement('div');particleLayer.className='ambient-particles';document.body.appendChild(particleLayer);
for(let i=0;i<22;i++){
  const p=document.createElement('i');p.style.left=(Math.random()*100)+'%';
  p.style.animationDelay=(Math.random()*14)+'s';p.style.animationDuration=(11+Math.random()*13)+'s';
  p.style.setProperty('--drift',(Math.random()*90-45)+'px');particleLayer.appendChild(p);
}
