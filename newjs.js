const DISHES = [
  {id:1,name:'Margherita Pizza',cat:'pizza',tag:'Pizza',tagClass:'tag-orange',price:299,desc:'Classic tomato, mozzarella & fresh basil.',img:'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&q=80'},
  {id:2,name:'Classic Burger',cat:'burger',tag:'Burgers',tagClass:'tag-orange',price:149,desc:'Double patty, cheese & smoky house sauce.',img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80'},
  {id:3,name:'Hakka Noodles',cat:'noodles',tag:'Noodles',tagClass:'tag-green',price:179,desc:'Wok-tossed with crunchy veggies & soy sauce.',img:'https://images.unsplash.com/photo-1612927601601-6638404737ce?w=500&q=80'},
  {id:4,name:'Chocolate Cake',cat:'desserts',tag:'Desserts',tagClass:'tag-orange',price:149,desc:'Rich dark chocolate, layered to perfection.',img:'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&q=80'},
  {id:5,name:'Veg Tacos (3pc)',cat:'tacos',tag:'Tacos',tagClass:'tag-green',price:159,desc:'Crunchy shell, fresh salsa & jalapeños.',img:'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=500&q=80'},
  {id:6,name:'Mango Shake',cat:'drinks',tag:'Drinks',tagClass:'tag-yellow',price:99,desc:'Thick, chilled & made with 100% real mango.',img:'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=500&q=80'},
  {id:7,name:'Cold Coffee',cat:'coffee',tag:'Cold Coffee',tagClass:'tag-orange',price:129,desc:'Creamy, chilled, topped with a scoop of ice cream.',img:'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&q=80'},
  {id:8,name:'Steamed Momos',cat:'momos',tag:'Momos',tagClass:'tag-green',price:129,desc:'Chatpata stuffed veggie momos with spicy chutney.',img:'https://images.unsplash.com/photo-1626777553635-be43dac96d44?w=500&q=80'},
  {id:9,name:'Masala Maggi',cat:'maggie',tag:'Maggie',tagClass:'tag-yellow',price:89,desc:'2 minutes for noodles, forever for the memories.',img:'https://images.unsplash.com/photo-1612927601601-6638404737ce?w=500&q=80'},
  {id:10,name:'Veggie Sandwich',cat:'sandwich',tag:'Sandwich',tagClass:'tag-green',price:99,desc:'Toasted vegetarian sandwich with layered veggies.',img:'https://images.unsplash.com/photo-1539252554935-80c7f44ce2c6?w=500&q=80'},
  {id:11,name:'Pepperoni Pizza',cat:'pizza',tag:'Pizza',tagClass:'tag-orange',price:349,desc:'Loaded pepperoni with extra cheese & herbs.',img:'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80'},
  {id:12,name:'Cheese Burger',cat:'burger',tag:'Burgers',tagClass:'tag-orange',price:169,desc:'Triple cheese stack with crispy onions.',img:'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=500&q=80'},
];

const CHEFS = [
  {name:'Riya Sharma',role:'Head Chef',exp:'12 Years',img:'https://aaft.com/blog/wp-content/uploads/2024/09/pikaso_texttoimage_Steps-to-Becoming-a-Professional-Chef-in-India-wom-1024x701.jpeg'},
  {name:'Chirag Agarwal',role:'Sous Chef',exp:'14 Years',img:'https://t4.ftcdn.net/jpg/06/04/01/01/360_F_604010192_mz92kd8geWy7iyw6FFM0OQ7AJdXtI9sY.jpg'},
  {name:'Komal Sharma',role:'Pastry Chef',exp:'8 Years',img:'https://t3.ftcdn.net/jpg/01/31/26/28/360_F_131262859_CZALT0OyZYSXD3cekthMmJuJQXol8uRA.jpg'},
  {name:'Chetan Sharma',role:'Line Cook',exp:'6 Years',img:'https://aihmdoon.com/wp-content/uploads/2025/10/image-1024x512.png'},
  {name:'Anjali Verma',role:'Grill Specialist',exp:'9 Years',img:'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&q=80'},
  {name:'Vikram Singh',role:'Tandoor Chef',exp:'11 Years',img:'https://images.unsplash.com/photo-1583394293214-0b6f7d79bd84?w=400&q=80'},
  {name:'Neha Kapoor',role:'Dessert Chef',exp:'7 Years',img:'https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=400&q=80'},
  {name:'Aman Joshi',role:'Italian Cuisine',exp:'10 Years',img:'https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=400&q=80'},
];

const SHOP_PRODUCTS = [
  {name:'House Hot Sauce',price:149,rating:'★★★★★ (38)',desc:'Signature fiery house-crafted chilli sauce.',img:'https://images.unsplash.com/photo-1571167530149-c1105da4c2c8?w=500&q=80'},
  {name:'BBQ Marinade Mix',price:179,rating:'★★★★☆ (24)',desc:'Smoky blend perfect for grilling at home.',img:'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500&q=80'},
  {name:'Cold Brew Concentrate',price:199,rating:'★★★★★ (52)',desc:'Just add milk for instant cold coffee.',img:'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&q=80'},
  {name:'Cheesy Dip Combo',price:129,rating:'★★★★☆ (19)',desc:'Three flavors, perfect with fries or nachos.',img:'https://images.unsplash.com/photo-1625398407796-82650a8c135f?w=500&q=80'},
  {name:'Brownie Mix Pack',price:159,rating:'★★★★★ (45)',desc:'Bake restaurant-style brownies at home.',img:'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&q=80'},
  {name:'Snack Combo Box',price:249,rating:'★★★★☆ (31)',desc:'Assorted premium snacks, perfect for sharing.',img:'https://images.unsplash.com/photo-1630703030316-3e0ee4de7a85?w=500&q=80'},
];

const BLOGS = [
  {title:'5 Secrets Behind Our Famous Cheese Burger',date:'June 10, 2026',author:'Chef Riya',desc:'Discover the grilling technique and house sauce blend that makes our burger unforgettable.',img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80'},
  {title:'How to Pair Sauces with Street Food',date:'June 5, 2026',author:'Chirag A.',desc:'Our Sous Chef shares his guide to building flavor through the perfect sauce pairing.',img:'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&q=80'},
  {title:'Why Fresh Ingredients Make All the Difference',date:'May 28, 2026',author:'Team TB',desc:'We source fresh daily — here\'s why that matters for taste and quality.',img:'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=80'},
  {title:'The Art of the Perfect Cold Coffee',date:'May 20, 2026',author:'Chef Neha',desc:'From bean to blend, our Dessert Chef explores the science behind the ultimate cold coffee.',img:'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&q=80'},
  {title:'Top 10 Most Ordered Dishes This Season',date:'May 12, 2026',author:'Team TB',desc:'Curious what other foodies are loving? We reveal our bestsellers this summer.',img:'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80'},
  {title:'Street Food to Gourmet: Our Journey',date:'May 2, 2026',author:'Founder',desc:'How a small stall turned into a beloved neighborhood favorite, one bite at a time.',img:'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80'},
];

const GALLERY_IMGS = [
  'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700&q=80',
  'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=700&q=80',
  'https://images.unsplash.com/photo-1612927601601-6638404737ce?w=700&q=80',
  'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=700&q=80',
  'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=700&q=80',
  'https://images.unsplash.com/photo-1626777553635-be43dac96d44?w=700&q=80',
  'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=700&q=80',
  'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=700&q=80',
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80',
];

const FILTERS = [
  {key:'all',label:'All Items',icon:''},
  {key:'pizza',label:'Pizza',icon:'🍕'},
  {key:'burger',label:'Burgers',icon:'🍔'},
  {key:'tacos',label:'Tacos',icon:'🌮'},
  {key:'noodles',label:'Noodles',icon:'🍜'},
  {key:'desserts',label:'Desserts',icon:'🍰'},
  {key:'drinks',label:'Drinks',icon:'🥤'},
  {key:'coffee',label:'Cold Coffee',icon:'☕'},
  {key:'momos',label:'Momos',icon:'🥟'},
  {key:'maggie',label:'Maggie',icon:'🍝'},
  {key:'sandwich',label:'Sandwich',icon:'🥪'},
];

let cart = [];

function addToCart(id, btnEl){
  const item = DISHES.find(x=>x.id===id);
  if(!item) return;
  const ex = cart.find(c=>c.id===item.id);
  if(ex) ex.qty++;
  else cart.push({...item, qty:1});
  updateCartBadge();
  renderCartDrawer();
  toast('🛒 "'+item.name+'" added to cart!');
  if(btnEl){
    btnEl.classList.add('added');
    btnEl.textContent='✓';
    setTimeout(()=>{btnEl.classList.remove('added');btnEl.textContent='+'},1100);
  }
}

function addProductToCart(name,price,img){
  const ex = cart.find(c=>c.name===name);
  if(ex) ex.qty++;
  else cart.push({id:'p-'+name,name,price,img,qty:1,tag:'Shop Item'});
  updateCartBadge(); renderCartDrawer();
  toast('🛒 "'+name+'" added to cart!');
}

function updateCartBadge(){
  const t = cart.reduce((s,i)=>s+i.qty,0);
  document.getElementById('cartBadge').textContent = t;
}

function renderCartDrawer(){
  const wrap = document.getElementById('cartItemsWrap');
  const ft = document.getElementById('cartFooter');
  if(!cart.length){
    wrap.innerHTML = '<div class="cart-empty"><div class="ce-ico">🛒</div><p style="font-weight:700;margin-bottom:6px">Your cart is empty</p><p style="font-size:.85rem">Add some tasty items!</p></div>';
    ft.style.display='none'; return;
  }
  ft.style.display='block';
  wrap.innerHTML = cart.map(i=>`
    <div class="ci-row">
      <img src="${i.img}" alt="${i.name}" onerror="this.src='https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=80'">
      <div class="ci-info">
        <h4>${i.name}</h4>
        <div class="ci-cat">${i.tag||''}</div>
        <div class="ci-qty-row">
          <button class="qty-btn" onclick="changeQty(${JSON.stringify(i.id)},-1)">−</button>
          <span style="font-weight:700;font-size:.9rem">${i.qty}</span>
          <button class="qty-btn" onclick="changeQty(${JSON.stringify(i.id)},1)">+</button>
        </div>
      </div>
      <div class="ci-price">₹${i.price*i.qty}</div>
    </div>`).join('');
  const total = cart.reduce((s,i)=>s+i.price*i.qty,0);
  document.getElementById('cartTotalAmt').textContent = '₹'+total;
}

function changeQty(id,delta){
  const i = cart.find(c=>c.id===id);
  if(!i) return;
  i.qty += delta;
  if(i.qty<=0) cart = cart.filter(c=>c.id!==id);
  updateCartBadge(); renderCartDrawer();
}

function openCart(){
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
  document.body.style.overflow='hidden';
  closeMobile();
}
function closeCart(){
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
  document.body.style.overflow='';
}
function checkout(){
  toast('🎉 Order placed successfully! Thank you.');
  cart=[]; updateCartBadge(); renderCartDrawer();
  setTimeout(closeCart,900);
}

function openBooking(){
  document.getElementById('bookModal').classList.add('active');
  document.body.style.overflow='hidden';
  closeMobile();
}
function closeBooking(){
  document.getElementById('bookModal').classList.remove('active');
  document.body.style.overflow='';
}
document.getElementById('bookModal').addEventListener('click',e=>{
  if(e.target.id==='bookModal') closeBooking();
});
document.addEventListener('keydown',e=>{ if(e.key==='Escape'){closeBooking(); closeCart(); closeMobile();} });

function submitBooking(e){
  e.preventDefault();
  closeBooking();
  toast('🎉 Table booked successfully! See you soon.');
  e.target.reset();
  setDefaultDate();
}

function setDefaultDate(){
  const dateInput = document.querySelector('#bookForm input[type="date"]');
  if(dateInput){
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }
}

function submitContactForm(e){
  e.preventDefault();
  toast('✅ Message sent! We\'ll get back to you soon.');
  e.target.reset();
}

function subscribeNow(){
  const input = document.getElementById('subEmail');
  const email = input.value.trim();
  if(!email || !email.includes('@')){
    toast('⚠️ Please enter a valid email address.');
    return;
  }
  toast('✅ Subscribed! Thank you for joining TastyBite.');
  input.value='';
}

function openMobile(){
  document.getElementById('mobOverlay').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeMobile(){
  document.getElementById('mobOverlay').classList.remove('open');
  document.body.style.overflow='';
}
document.getElementById('mobOverlay').addEventListener('click',e=>{
  if(e.target.id==='mobOverlay') closeMobile();
});

function toast(msg){
  const el = document.getElementById('toastEl');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(()=>el.classList.remove('show'), 3000);
}

function goPage(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  const pg = document.getElementById(id);
  if(pg) pg.classList.add('active');
  window.scrollTo({top:0,behavior:'smooth'});
  document.querySelectorAll('.nav-link').forEach(a=>{
    a.classList.toggle('active', a.dataset.pg===id);
  });
  closeMobile();
  
  const footer = document.getElementById('siteFooter');
  if(footer && pg) pg.appendChild(footer);
  setTimeout(runReveal,120);
}

function filterAndGo(catKey){
  goPage('menu');
  setTimeout(()=>setMenuFilter(catKey), 150);
}

function dishCardHTML(d){
  return `<div class="dish-card" data-cat="${d.cat}">
    <div class="dish-img-box"><img src="${d.img}" alt="${d.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80'"><div class="dish-badge"><span class="tag ${d.tagClass}">${d.tag}</span></div></div>
    <div class="dish-body">
      <h3>${d.name}</h3><p>${d.desc}</p>
      <div class="dish-foot">
        <span class="dish-price">₹${d.price}</span>
        <button class="add-circle" onclick="addToCart(${d.id}, this)">+</button>
      </div>
    </div>
  </div>`;
}

function filterButtonsHTML(activeKey){
  return FILTERS.map(f=>`<button class="filter-btn ${f.key===activeKey?'active':''}" data-f="${f.key}" onclick="setHomeFilter('${f.key}')">${f.icon?f.icon+' ':''}${f.label}</button>`).join('');
}
function filterButtonsHTMLMenu(activeKey){
  return FILTERS.map(f=>`<button class="filter-btn ${f.key===activeKey?'active':''}" data-f="${f.key}" onclick="setMenuFilter('${f.key}')">${f.icon?f.icon+' ':''}${f.label}</button>`).join('');
}

let homeFilter='all';
function setHomeFilter(key){
  homeFilter=key;
  document.querySelectorAll('#homeFilters .filter-btn').forEach(b=>b.classList.toggle('active', b.dataset.f===key));
  renderHomeDishes();
}
function renderHomeDishes(){
  document.getElementById('homeFilters').innerHTML = filterButtonsHTML(homeFilter);
  const grid = document.getElementById('homeDishGrid');
  const filtered = homeFilter==='all' ? DISHES.slice(0,8) : DISHES.filter(d=>d.cat===homeFilter);
  grid.innerHTML = filtered.map(dishCardHTML).join('') || '<p style="text-align:center;grid-column:1/-1;color:var(--gray)">No items in this category yet.</p>';
  runReveal();
}


let menuFilter='all';
function setMenuFilter(key){
  menuFilter=key;
  document.querySelectorAll('#menuFilters .filter-btn').forEach(b=>b.classList.toggle('active', b.dataset.f===key));
  renderMenuDishes();
}
function renderMenuDishes(){
  document.getElementById('menuFilters').innerHTML = filterButtonsHTMLMenu(menuFilter);
  const grid = document.getElementById('menuDishGrid');
  const filtered = menuFilter==='all' ? DISHES : DISHES.filter(d=>d.cat===menuFilter);
  grid.innerHTML = filtered.map(dishCardHTML).join('') || '<p style="text-align:center;grid-column:1/-1;color:var(--gray)">No items in this category yet.</p>';
}

function renderShop(){
  const grid = document.getElementById('shopGrid');
  grid.innerHTML = SHOP_PRODUCTS.map(p=>`
    <div class="shop-card">
      <img class="shop-img" src="${p.img}" alt="${p.name}" loading="lazy">
      <div class="shop-body">
        <div class="shop-rating">${p.rating}</div>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="shop-foot">
          <span class="shop-price">₹${p.price}</span>
          <button class="btn btn-orange" style="padding:9px 16px;font-size:.78rem" onclick="addProductToCart('${p.name}',${p.price},'${p.img}')">Add to Cart</button>
        </div>
      </div>
    </div>`).join('');
}

function renderBlog(){
  const grid = document.getElementById('blogGrid');
  grid.innerHTML = BLOGS.map(b=>`
    <div class="blog-card">
      <img class="blog-img" src="${b.img}" alt="${b.title}" loading="lazy">
      <div class="blog-body">
        <div class="blog-meta"><span>📅 ${b.date}</span><span>👤 ${b.author}</span></div>
        <h3>${b.title}</h3>
        <p>${b.desc}</p>
        <a class="read-more" onclick="toast('📖 Opening article...')">Read More →</a>
      </div>
    </div>`).join('');
}

function chefCardHTML(c){
  return `<div class="chef-card">
    <div class="chef-img-wrap">
      <img src="${c.img}" alt="${c.name}" loading="lazy">
      <div class="chef-exp-pill">${c.exp} Experience</div>
    </div>
    <div class="chef-info"><h4>${c.name}</h4><span class="role">${c.role}</span></div>
  </div>`;
}
function renderChefs(){
  document.getElementById('chefsHomeGrid').innerHTML = CHEFS.slice(0,4).map(chefCardHTML).join('');
  document.getElementById('chefsAllGrid').innerHTML = CHEFS.map(chefCardHTML).join('');
}

function renderGallery(){
  document.getElementById('galGrid').innerHTML = GALLERY_IMGS.map(src=>`<div class="gi"><img src="${src}" alt="Gallery image" loading="lazy"></div>`).join('');
}

function buildTicker(){
  const items = ['Fresh Ingredients','Fast Delivery','Best Burgers in Town','Hot & Crispy Pizza','100% Real Mango Shakes','Hygienic Kitchen','Top Rated Chefs','Book a Table Today','Loaded Momos','Spicy Maggie'];
  const doubled = [...items,...items];
  document.getElementById('tickerTrack').innerHTML = doubled.map(t=>`<span class="tick-item"><span class="tick-dot"></span>${t}</span>`).join('');
}

const siteNav = document.getElementById('siteNav');
const scrollBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  siteNav.classList.toggle('scrolled', y > 50);
  scrollBtn.classList.toggle('visible', y > 400);
  runReveal();
});
scrollBtn.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

function runReveal(){
  document.querySelectorAll('.reveal:not(.vis)').forEach(el=>{
    const r = el.getBoundingClientRect();
    if(r.top < window.innerHeight - 80) el.classList.add('vis');
  });
}

function animateStats(){
  const nums = document.querySelectorAll('.stat-num');
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting && !entry.target.dataset.done){
        entry.target.dataset.done = '1';
        const text = entry.target.textContent;
        const num = parseFloat(text.replace(/[^0-9.]/g,''));
        const suffix = text.replace(/[0-9.,]/g,'');
        const isDecimal = text.includes('.');
        const steps = 50, duration = 1400;
        let cur = 0;
        const step = num/steps;
        const timer = setInterval(()=>{
          cur += step;
          if(cur >= num){ cur = num; clearInterval(timer); }
          entry.target.textContent = (isDecimal ? cur.toFixed(1) : Math.floor(cur).toLocaleString()) + suffix;
        }, duration/steps);
        obs.unobserve(entry.target);
      }
    });
  },{threshold:0.4});
  nums.forEach(n=>obs.observe(n));
}

buildTicker();
renderHomeDishes();
renderMenuDishes();
renderShop();
renderBlog();
renderChefs();
renderGallery();
renderCartDrawer();
setDefaultDate();

document.getElementById('home').appendChild(document.getElementById('siteFooter'));

setTimeout(()=>{ runReveal(); animateStats(); }, 200);