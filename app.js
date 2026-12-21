const seed = [
  {id:101,title:'Sidr Amber',color:'Honey · Sandalwood',weight:42,size:8,price:85,status:'available',seller:'Salem A.'},
  {id:102,title:'Deep Sea',color:'Indigo · Natural stone',weight:56,size:9,price:145,status:'available',seller:'Hamad K.'},
  {id:103,title:'Olive Grove',color:'Olive · Classic',weight:38,size:7,price:100,status:'available',seller:'Fahad M.'},
  {id:104,title:'Desert Rose',color:'Rose · Hand polished',weight:49,size:8,price:220,status:'available',seller:'Mubarak S.'}
];
let items = JSON.parse(localStorage.getItem('nawader-demo-items') || 'null') || seed;
let sales = [];
let role = 'buyer';
let lang = 'en';
const $ = (id) => document.getElementById(id);
const words = {
  en:{buyer:'Buyer view',seller:'Seller view',owner:'Owner view',available:'Available misbah',request:'Ask about this piece',record:'Record a sale',availableTag:'AVAILABLE',empty:'The collection is being assembled',emptySub:'New misbah will appear here as sellers add their pieces.',sellerTitle:'Your collection',ownerTitle:'Operations overview',buyerTitle:'Your purchases',inventory:'INVENTORY',history:'TRANSACTION HISTORY',noSales:'No demo sales recorded in this session yet.',noItems:'No pieces listed yet.',misbah:'Misbah',buyer:'Buyer',seller:'Seller',price:'Price',fee:'Owner fee',date:'Date',receipt:'Receipt',sale:'Sale recorded',viewReceipt:'Your buyer receipt is ready. WhatsApp delivery is simulated in this preview.',ownerNote:'Demo only · session data',welcomeSeller:'Seller view shows your pieces and session sales.',welcomeOwner:'Owner view shows all demo listings and sale fees.',buyerCivil:'Buyer civil ID',buyerPhone:'Buyer phone',service:'Service',add:'Add a misbah',title:'Misbah title',color:'Color / material',weight:'Weight (g)',size:'Size (mm)',priceKD:'Price (KD)',save:'Add to demo collection',cancel:'Cancel',ownerFees:'OWNER FEES',availablePieces:'AVAILABLE PIECES',salesRecorded:'RECORDED SALES',notSent:'WhatsApp notices are not sent from a static preview.',added:'Demo listing added in this browser.',required:'Please fill in all fields.',saleSuccess:'Demo sale recorded. Buyer receipt is shown below.',saleNone:'No available pieces to sell.',contact:'This demo has no live seller contact or purchase flow.',buyerName:'Buyer full name',confirm:'Confirm demo sale',chooseService:'Choose service',collection:'Collection',pickup:'Pickup',delivery:'Delivery',returned:'Returned',buyerReceipt:'BUYER RECEIPT',sellerReceipt:'Seller',thank:'Thank you for choosing Nawader',unknown:'Guest buyer',ownerReceipt:'OWNER RECEIPT',transaction:'Sale'},
  ar:{buyer:'واجهة المشتري',seller:'واجهة البائع',owner:'واجهة المالك',available:'المسابيح المتاحة',request:'استفسر عن هذا المسباح',record:'تسجيل البيع',availableTag:'متاح',empty:'نعمل على تجهيز المجموعة',emptySub:'ستظهر المسابيح هنا عند إضافتها من البائعين.',sellerTitle:'المسابيح الخاصة بك',ownerTitle:'نظرة عامة على العمليات',buyerTitle:'مشترياتك',inventory:'المخزون',history:'سجل المعاملات',noSales:'لا توجد مبيعات تجريبية في هذه الجلسة بعد.',noItems:'لا توجد مسابيح معروضة بعد.',misbah:'المسباح',buyer:'المشتري',seller:'البائع',price:'السعر',fee:'رسوم المالك',date:'التاريخ',receipt:'الإيصال',sale:'تم تسجيل البيع',viewReceipt:'إيصال المشتري جاهز. إرسال واتساب محاكاة في هذه المعاينة.',ownerNote:'تجريبي فقط · بيانات الجلسة',welcomeSeller:'تعرض واجهة البائع مسابيحك ومبيعات الجلسة.',welcomeOwner:'تعرض واجهة المالك كل المسابيح التجريبية ورسوم البيع.',buyerCivil:'الرقم المدني للمشتري',buyerPhone:'هاتف المشتري',service:'الخدمة',add:'أضف مسباحاً',title:'اسم المسباح',color:'اللون / المادة',weight:'الوزن (غرام)',size:'المقاس (مم)',priceKD:'السعر (د.ك)',save:'أضف للمجموعة التجريبية',cancel:'إلغاء',ownerFees:'رسوم المالك',availablePieces:'المسابيح المتاحة',salesRecorded:'المبيعات المسجلة',notSent:'لا يتم إرسال رسائل واتساب من المعاينة الثابتة.',added:'تمت إضافة المسباح التجريبي في هذا المتصفح.',required:'يرجى تعبئة جميع الحقول.',saleSuccess:'تم تسجيل البيع التجريبي. الإيصال ظاهر أدناه.',saleNone:'لا توجد مسابيح متاحة للبيع.',contact:'لا تتضمن هذه المعاينة وسيلة تواصل أو شراء فعلية.',buyerName:'اسم المشتري الكامل',confirm:'تأكيد البيع التجريبي',chooseService:'اختر الخدمة',collection:'استلام',pickup:'استلام ذاتي',delivery:'توصيل',returned:'مرتجع',buyerReceipt:'إيصال المشتري',sellerReceipt:'البائع',thank:'شكراً لاختياركم نوادر',unknown:'مشتري زائر',ownerReceipt:'إيصال المالك',transaction:'البيع'}
};
const tr = (key) => words[lang][key] || key;
const fmt = (num) => `${Number(num).toFixed(3)} KD`;
function renderCards(){
  const shown = items;
  $('count').textContent = `${String(shown.length).padStart(2,'0')} ${lang==='ar'?'معروض':'LISTED'}`;
  $('cards').innerHTML = shown.length ? shown.map(x=>`<article class="card"><div class="card-image"><span class="item-index">NK / ${String(x.id).padStart(3,'0')}</span><span class="stone">✦</span><span class="color-tag">${escapeHTML(x.color)}</span></div><div class="card-content"><div class="card-title"><h3>${escapeHTML(x.title)}</h3><strong>${Number(x.price).toFixed(3)} <small>KD</small></strong></div><p>${lang==='ar'?'قطعة مميزة، مختارة بعناية.':'A distinctive piece, carefully presented.'}</p><div class="specs"><span>${x.weight} g</span><span>${x.size} mm</span><span>${lang==='ar'?'البائع':'Seller'} · ${escapeHTML(x.seller)}</span></div>${role==='buyer'?`<button class="text-button ask" data-id="${x.id}">${tr('request')} ↗</button>`:x.status==='available'?`<button class="button dark full sell" data-id="${x.id}">${tr('record')} →</button>`:`<span class="demo-badge">${lang==='ar'?'مباع':'SOLD'}</span>`}</div></article>`).join('') : `<div class="empty"><span>✦</span><h3>${tr('empty')}</h3><p>${tr('emptySub')}</p></div>`;
  document.querySelectorAll('.sell').forEach(b=>b.onclick=()=>openSale(Number(b.dataset.id)));
  document.querySelectorAll('.ask').forEach(b=>b.onclick=()=>toast(tr('contact')));
}
function renderActivity(){
  const section=$('activity');
  section.classList.toggle('hidden',role==='buyer');
  $('addButton').classList.toggle('hidden',role==='buyer');
  $('activityTitle').textContent=role==='seller'?tr('sellerTitle'):tr('ownerTitle');
  if(role==='seller') $('activityTitle').textContent=tr('history');
  const ownSales=sales;
  const ownerFee=ownSales.reduce((a,s)=>a+s.fee,0);
  const stats=role==='owner'?`<div class="stats"><div><span>${tr('availablePieces')}</span><b>${items.filter(x=>x.status==='available').length}</b></div><div><span>${tr('salesRecorded')}</span><b>${sales.length}</b></div><div><span>${tr('ownerFees')}</span><b>${fmt(ownerFee)}</b></div></div>`:'';
  let summary=section.querySelector('.stats');if(summary)summary.remove();
  if(stats)section.insertAdjacentHTML('afterbegin',stats);
  $('salesRows').innerHTML=ownSales.length?ownSales.slice().reverse().map(s=>`<tr><td>${escapeHTML(s.title)}</td><td>${escapeHTML(s.buyerName)}</td><td>${escapeHTML(s.seller)}</td><td>${fmt(s.price)}</td><td>${fmt(s.fee)}</td><td>${s.date}</td><td><button class="text-button receipt-row" data-id="${s.id}">${tr('receipt')} →</button></td></tr>`).join(''):`<tr><td colspan="7" class="empty-row">${tr('noSales')}</td></tr>`;
  document.querySelectorAll('.receipt-row').forEach(b=>b.onclick=()=>showReceipt(sales.find(s=>s.id===Number(b.dataset.id))));
}
function render(){
  $('roleSelect').value=role;
  $('roleSelect').options[0].text=tr('buyer');$('roleSelect').options[1].text=tr('seller');$('roleSelect').options[2].text=tr('owner');
  renderCards();renderActivity();
  document.querySelectorAll('[data-en]').forEach(el=>el.textContent=el.dataset[lang]);
  $('addButton').textContent=tr('add');
}
function openSale(id){
  const item=items.find(x=>x.id===id&&x.status==='available');if(!item)return toast(tr('saleNone'));
  $('modalTitle').textContent=tr('record');
  $('saleForm').innerHTML=`<label>${tr('misbah')}<select name="item">${items.filter(x=>x.status==='available').map(x=>`<option value="${x.id}" ${x.id===id?'selected':''}>${escapeHTML(x.title)} · ${fmt(x.price)}</option>`).join('')}</select></label><label>${tr('buyerName')}<input name="buyer_name" required maxlength="120"></label><label>${tr('buyerCivil')}<input name="buyer_civil_id" required maxlength="32"></label><label>${tr('buyerPhone')}<input name="buyer_phone" required type="tel" placeholder="+965 5555 5555"></label><label>${tr('service')}<select name="service"><option>${tr('collection')}</option><option>${tr('pickup')}</option><option>${tr('delivery')}</option><option>${tr('returned')}</option></select></label><div id="feePreview" class="fee-preview"></div><button class="button dark full" type="submit">${tr('confirm')} →</button>`;
  const itemSelect=$('saleForm').elements.item;
  const updateFee=()=>{const picked=items.find(x=>x.id===Number(itemSelect.value));const fee=picked.price>100?picked.price*.05:5;$('feePreview').innerHTML=`${tr('fee')} <strong>${fmt(fee)}</strong>`;};
  itemSelect.onchange=updateFee;updateFee();
  $('saleForm').onsubmit=(ev)=>{ev.preventDefault();const data=new FormData(ev.target);const picked=items.find(x=>x.id===Number(data.get('item')));const fee=picked.price>100?picked.price*.05:5;picked.status='sold';const sale={id:Date.now(),title:picked.title,price:picked.price,fee,buyerName:data.get('buyer_name'),buyerCivilId:data.get('buyer_civil_id'),buyerPhone:data.get('buyer_phone'),service:data.get('service'),seller:picked.seller,date:new Date().toLocaleDateString(lang==='ar'?'ar-KW':'en-GB')};sales.push(sale);closeModal();render();showReceipt(sale);};
  $('modal').classList.remove('hidden');
}
function openAdd(){
  $('modalTitle').textContent=tr('add');
  $('saleForm').innerHTML=`<label>${tr('title')}<input name="title" required maxlength="80"></label><label>${tr('color')}<input name="color" required maxlength="80"></label><label>${tr('weight')}<input name="weight" required type="number" min="1" step="0.01"></label><label>${tr('size')}<input name="size" required type="number" min="1" step="0.01"></label><label>${tr('priceKD')}<input name="price" required type="number" min="0.001" step="0.001"></label><button class="button dark full" type="submit">${tr('save')} →</button>`;
  $('saleForm').onsubmit=(ev)=>{ev.preventDefault();const f=new FormData(ev.target);items.unshift({id:Date.now()%100000,title:f.get('title'),color:f.get('color'),weight:Number(f.get('weight')),size:Number(f.get('size')),price:Number(f.get('price')),status:'available',seller:role==='seller'?'You':'Demo seller'});localStorage.setItem('nawader-demo-items',JSON.stringify(items));closeModal();render();toast(tr('added'));};
  $('modal').classList.remove('hidden');
}
function showReceipt(s){if(!s)return;const civ=lang==='ar'?'الرقم المدني':'Civil ID';const message=lang==='ar'?`<b>${tr('buyerReceipt')}</b><br>${tr('misbah')}: ${escapeHTML(s.title)}<br>${tr('buyer')}: ${escapeHTML(s.buyerName)}<br>${civ}: ${escapeHTML(s.buyerCivilId)}<br>${tr('price')}: ${fmt(s.price)}<br>${tr('service')}: ${escapeHTML(s.service)}<br><br>${tr('notSent')}`:`<b>${tr('buyerReceipt')}</b><br>${tr('misbah')}: ${escapeHTML(s.title)}<br>${tr('buyer')}: ${escapeHTML(s.buyerName)}<br>${civ}: ${escapeHTML(s.buyerCivilId)}<br>${tr('price')}: ${fmt(s.price)}<br>${tr('service')}: ${escapeHTML(s.service)}<br><br>${tr('notSent')}`;toastHTML(message);}
function closeModal(){$('modal').classList.add('hidden')}
let toastTimer;function toast(s){toastHTML(escapeHTML(s))}function toastHTML(s){const el=$('toast');el.innerHTML=s;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),5000)}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
$('roleSelect').onchange=e=>{role=e.target.value;render();if(role!=='buyer')$('activity').scrollIntoView({behavior:'smooth'})};
$('dashboardLink').onclick=()=>{if(role==='buyer')toast(tr('contact'));else $('activity').scrollIntoView({behavior:'smooth'})};
$('languageButton').onclick=()=>{lang=lang==='en'?'ar':'en';document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';$('languageButton').textContent=lang==='ar'?'English':'عربي';render()};
$('addButton').onclick=openAdd;$('closeModal').onclick=closeModal;$('modal').onclick=e=>{if(e.target===$('modal'))closeModal()};document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
render();
