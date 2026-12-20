'use strict';
const data=window.PHARMACY_DATA,$=id=>document.getElementById(id);
const set=(id,v)=>{if(v!==null&&v!==undefined&&v!=='')$(id).textContent=v};
// Translate interface text only; stock and identity values remain as uploaded.
const hi={"Rows per page":"प्रति पृष्ठ रिकॉर्ड","Page":"पृष्ठ","Stock pagination":"स्टॉक पृष्ठ","Go to page":"पृष्ठ चुनें","Quick contact":"त्वरित संपर्क","Call now":"अभी कॉल करें","WhatsApp":"व्हाट्सऐप","Email":"ईमेल","Skip to content":"मुख्य सामग्री पर जाएँ","Open 24 hours · Every day":"24 घंटे खुला · हर दिन","Call 99883 31445":"कॉल करें 99883 31445","Siddharth Nagar, Uttar Pradesh":"सिद्धार्थ नगर, उत्तर प्रदेश","Home":"होम","Medicines":"दवाइयाँ","Licences":"लाइसेंस","Pharmacist":"फार्मासिस्ट","Contact":"संपर्क","Call pharmacy":"फार्मेसी को कॉल करें","OPEN 24/7":"24/7 खुला","Your local pharmacy,":"आपकी स्थानीय फार्मेसी,","always within reach.":"हमेशा आपके पास।","Find medicine stock information, pharmacy licences and contact details for S P Pharmaceuticals.":"S P Pharmaceuticals की दवाइयों का स्टॉक, फार्मेसी लाइसेंस और संपर्क विवरण देखें।","Find medicines":"दवाइयाँ खोजें","Get directions ↗":"रास्ता देखें ↗","Sadi Chauraha, Siddharth Nagar, Uttar Pradesh":"साड़ी चौराहा, सिद्धार्थ नगर, उत्तर प्रदेश","PHARMACY":"फार्मेसी","Opening hours":"खुलने का समय","24 hours, every day":"24 घंटे, हर दिन","Weekly medicine stock":"साप्ताहिक दवा स्टॉक","Update pending":"अपडेट बाकी है","Check the stock register":"स्टॉक सूची देखें","Search weekly inventory":"साप्ताहिक स्टॉक खोजें","Licence details":"लाइसेंस विवरण","Registration information":"पंजीकरण जानकारी","Professional details":"व्यावसायिक विवरण","Visit or call":"आएँ या कॉल करें","Contact & directions":"संपर्क और रास्ता","Medicine stock":"दवाइयों का स्टॉक","Search the pharmacy’s weekly published inventory.":"फार्मेसी की साप्ताहिक प्रकाशित स्टॉक सूची खोजें।","LAST UPDATED":"अंतिम अपडेट","Not yet published":"अभी प्रकाशित नहीं हुआ","Download CSV ↓":"CSV डाउनलोड करें ↓","All medicines":"सभी दवाइयाँ","In stock":"स्टॉक में","Out of stock":"स्टॉक में नहीं","All availability":"सभी उपलब्धता स्थितियाँ","Not specified":"निर्दिष्ट नहीं","Excel order":"Excel क्रम","Name A–Z":"नाम A–Z","Name Z–A":"नाम Z–A","Columns ▾":"कॉलम ▾","Reset":"रीसेट करें","No stock published yet":"अभी स्टॉक प्रकाशित नहीं हुआ","Weekly medicine stock will appear here once the pharmacy uploads its actual inventory.":"फार्मेसी के वास्तविक स्टॉक अपलोड करने पर साप्ताहिक सूची यहाँ दिखाई देगी।","Call pharmacy for availability":"उपलब्धता के लिए फार्मेसी को कॉल करें","0 records":"0 रिकॉर्ड","‹ Previous":"‹ पिछला","Next ›":"अगला ›","Stock is a weekly snapshot, not real-time availability.":"यह साप्ताहिक स्टॉक सूची है, वास्तविक समय की उपलब्धता नहीं।","Hospital or in-patient price disclosure applies if the pharmacy is classified as such. Pharmacy type is pending confirmation.":"अस्पताल या भर्ती मरीजों की फार्मेसी पर लागू होने पर मूल्य विवरण प्रकाशित किया जाता है। फार्मेसी के प्रकार की पुष्टि बाकी है।","Hospital/in-patient pharmacy: manufacturer, brand, generic name, PTR and PTC are published with stock.":"अस्पताल/भर्ती मरीजों की फार्मेसी: निर्माता, ब्रांड, जेनेरिक नाम, PTR और PTC स्टॉक के साथ प्रकाशित हैं।","Pharmacy licence information":"फार्मेसी लाइसेंस जानकारी","Registration and business details.":"पंजीकरण और व्यवसाय विवरण।","Verified by owner":"मालिक द्वारा सत्यापित","PHARMACY NAME":"फार्मेसी का नाम","LICENCE HOLDER":"लाइसेंस धारक","Pending information":"जानकारी बाकी है","DRUG LICENCE NO. 1":"औषधि लाइसेंस संख्या 1","DRUG LICENCE NO. 2":"औषधि लाइसेंस संख्या 2","REGISTERED ADDRESS":"पंजीकृत पता","Registered pharmacist":"पंजीकृत फार्मासिस्ट","Professional registration details.":"व्यावसायिक पंजीकरण विवरण।","Photo pending":"फोटो बाकी है","FULL NAME":"पूरा नाम","REGISTRATION NUMBER":"पंजीकरण संख्या","Contact & location":"संपर्क और स्थान","Speak with the pharmacy or plan your visit.":"फार्मेसी से बात करें या आने की योजना बनाएँ।","Call or email":"कॉल या ईमेल करें","Visit us":"हमारे यहाँ आएँ","Sadi Chauraha, Siddharth Nagar,":"साड़ी चौराहा, सिद्धार्थ नगर,","Uttar Pradesh, India":"उत्तर प्रदेश, भारत","Open Google Maps ↗":"Google Maps खोलें ↗","24 hours":"24 घंटे","24 × 7 (Open 24 hours)":"24 × 7 (24 घंटे खुला)","Every day of the week":"सप्ताह के हर दिन","Open 24/7":"24/7 खुला","Back to top ↑":"ऊपर जाएँ ↑","Directions":"रास्ता","Search medications…":"दवाइयाँ खोजें…","Search medicines":"दवाइयाँ खोजें","Filter availability":"उपलब्धता फ़िल्टर","Sort medicines":"दवाइयों का क्रम","Open menu":"मेनू खोलें","Close menu":"मेनू बंद करें","Main navigation":"मुख्य नेविगेशन","Quick links":"त्वरित लिंक","Registered pharmacist photograph":"पंजीकृत फार्मासिस्ट की फोटो","Published":"प्रकाशित","Review due":"अपडेट की समीक्षा बाकी है","No matching medicines":"कोई मिलती-जुलती दवा नहीं मिली","Try a different medicine name or reset the filters.":"दवा का दूसरा नाम खोजें या फ़िल्टर रीसेट करें।","Brand / medicine":"ब्रांड / दवा","Generic name":"जेनेरिक नाम","Manufacturer":"निर्माता","Strength":"दवा की शक्ति","Form":"दवा का रूप","Quantity":"मात्रा","Unit":"इकाई","PTR (INR)":"PTR (₹)","PTC (INR)":"PTC (₹)"};
let lang='en';try{if(localStorage.getItem('pharmacy-language')==='hi')lang='hi'}catch{}
const t=s=>lang==='hi'?(hi[s]??s):s;
const originals=[];
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
while(walker.nextNode()){const node=walker.currentNode,raw=node.nodeValue,key=raw.trim();if(Object.hasOwn(hi,key))originals.push({node,raw,key})}
const attrOriginals=[];document.querySelectorAll('[aria-label],[placeholder]').forEach(el=>{for(const name of ['aria-label','placeholder']){const value=el.getAttribute(name);if(value&&Object.hasOwn(hi,value))attrOriginals.push({el,name,value})}});
const columnLabel=c=>lang==='hi'?(hi[c.label]??c.label):c.label;
function applyLanguage(){
 document.documentElement.lang=lang;document.title=lang==='hi'?'S P Pharmaceuticals | फार्मेसी और दवाइयों का स्टॉक':'S P Pharmaceuticals | Pharmacy & Medicine Stock';
 for(const {node,raw,key} of originals)node.nodeValue=raw.replace(key,t(key));
 for(const {el,name,value} of attrOriginals)el.setAttribute(name,t(value));
 $('langEn').setAttribute('aria-pressed',String(lang==='en'));$('langHi').setAttribute('aria-pressed',String(lang==='hi'));
 menu.setAttribute('aria-label',t(menu.getAttribute('aria-expanded')==='true'?'Close menu':'Open menu'));
 $('holder').textContent=data.licenceHolder||t('Pending information');$('pharmacistName').textContent=data.pharmacist.name||t('Pending information');$('registration').textContent=data.pharmacist.registration||t('Pending information');$('hours').textContent=t(data.hours||'24 hours');
 const img=$('photo').querySelector('img');if(img)img.alt=t('Registered pharmacist photograph');
 if(hospital)set('priceInfo',t('Hospital/in-patient pharmacy: manufacturer, brand, generic name, PTR and PTC are published with stock.'));
 if(stockDate){const formatted=new Intl.DateTimeFormat(lang==='hi'?'hi-IN':'en-IN',{dateStyle:'medium',timeZone:'Asia/Kolkata'}).format(stockDate);set('lastUpdated',formatted);set('quickStock',formatted);set('stockStatus',t(stockFresh?'Published':'Review due'))}
 else{set('lastUpdated',t('Not yet published'));set('quickStock',t('Update pending'));set('stockStatus',t('Update pending'))}
 for(const label of $('columnOptions').querySelectorAll('label')){const column=cols.find(c=>c.key===label.dataset.key);if(column)label.lastChild.nodeValue=columnLabel(column)}
 render();
}
function changeLanguage(value){lang=value;try{localStorage.setItem('pharmacy-language',value)}catch{}applyLanguage()}

set('holder',data.licenceHolder);set('pharmacistName',data.pharmacist.name);set('registration',data.pharmacist.registration);set('hours',data.hours);
if(data.pharmacist.photo){const img=document.createElement('img');img.alt=t('Registered pharmacist photograph');img.src=data.pharmacist.photo;img.onload=()=> $('photo').replaceChildren(img)}
const menu=$('menu'),nav=$('navlinks');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label',t('Open menu'));menu.textContent='☰';nav.classList.remove('open')}
menu.addEventListener('click',()=>{if(menu.getAttribute('aria-expanded')==='true')return closeMenu();menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label',t('Close menu'));menu.textContent='×';nav.classList.add('open')});
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();$('columnPicker').open=false}});
const sections=[...document.querySelectorAll('main section[id]')];
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}},{rootMargin:'-15% 0px -55% 0px'});sections.forEach(s=>observer.observe(s))}
const stock=Array.isArray(data.stock)?data.stock:[], cols=Array.isArray(data.stockColumns)?data.stockColumns:[];
const available=r=>typeof r.quantity==='number'?(r.quantity>0?'in':'out'):'unknown';
const hasQuantity=cols.some(c=>c.key==='quantity'), nameKey=cols.find(c=>c.key==='name')?.key;
const hospital=data.pharmacyType==='hospital';
if(hospital)set('priceInfo','Hospital/in-patient pharmacy: manufacturer, brand, generic name, PTR and PTC are published with stock.');else if(data.pharmacyType==='retail')$('priceInfo').parentElement.hidden=true;
$('filters').hidden=!stock.length;$('stockSummary').hidden=!stock.length||!hasQuantity;$('availability').hidden=!hasQuantity;$('download').disabled=!stock.length;
let stockDate=null,stockFresh=false;
if(data.lastUpdated&&/^\d{4}-\d{2}-\d{2}$/.test(data.lastUpdated)){
 const date=new Date(data.lastUpdated+'T00:00:00+05:30');
 if(!Number.isNaN(+date)){stockDate=date;const age=(Date.now()-date)/86400000;stockFresh=age>=0&&age<8;if(stockFresh)$('stockStatus').classList.replace('pending','current')}
}
set('totalCount',stock.length);set('inCount',stock.filter(r=>available(r)==='in').length);set('outCount',stock.filter(r=>available(r)==='out').length);
const visible=new Set(cols.map(c=>c.key)), required=new Set(['name',...(hospital?['generic','manufacturer','ptr','ptc']:[])]);
for(const c of cols){const label=document.createElement('label'),input=document.createElement('input');input.type='checkbox';input.checked=true;input.disabled=required.has(c.key);input.addEventListener('change',()=>{if(input.checked)visible.add(c.key);else visible.delete(c.key);page=1;render()});label.dataset.key=c.key;label.append(input,document.createTextNode(columnLabel(c)));$('columnOptions').append(label)}
let pageSize=10,page=1,filtered=[];
function render(){
 const q=$('search').value.trim().toLocaleLowerCase(),filter=$('availability').value,order=$('sort').value;
 filtered=stock.filter(r=>cols.some(c=>String(r[c.key]??'').toLocaleLowerCase().includes(q))&&(!hasQuantity||filter==='all'||available(r)===filter));
 if(order!=='original')filtered.sort((a,b)=>String(a[nameKey]??'').localeCompare(String(b[nameKey]??''),'en',{numeric:true})*(order==='za'?-1:1));
 const pages=Math.max(1,Math.ceil(filtered.length/pageSize));page=Math.min(page,pages);
 const shown=cols.filter(c=>visible.has(c.key));
 $('columns').replaceChildren();for(const c of shown){const th=document.createElement('th');th.scope='col';th.textContent=columnLabel(c);$('columns').append(th)}
 $('rows').replaceChildren();for(const r of filtered.slice((page-1)*pageSize,page*pageSize)){const tr=document.createElement('tr');for(const c of shown){const td=document.createElement('td');td.dataset.label=columnLabel(c);td.textContent=r[c.key]??'—';tr.append(td)}$('rows').append(tr)}
 $('tableWrap').hidden=!filtered.length;$('empty').hidden=!!filtered.length;$('pendingAction').hidden=!!stock.length;
 $('empty').querySelector('h3').textContent=t(stock.length?'No matching medicines':'No stock published yet');
 $('empty').querySelector('p').textContent=t(stock.length?'Try a different medicine name or reset the filters.':'Weekly medicine stock will appear here once the pharmacy uploads its actual inventory.');
 const start=filtered.length?(page-1)*pageSize+1:0,end=Math.min(page*pageSize,filtered.length);
 const countText=lang==='hi'?filtered.length+' में से '+start+'–'+end+' रिकॉर्ड':start+'–'+end+' of '+filtered.length+' records';
 set('count',countText+(filtered.length!==stock.length?(lang==='hi'?' (कुल '+stock.length+')':' ('+stock.length+' total)'):''));
 $('pageSizeControl').hidden=!stock.length;$('pagination').hidden=!filtered.length;
 const jump=$('pageNumber');if(jump.options.length!==pages){jump.replaceChildren();for(let i=1;i<=pages;i++){const option=document.createElement('option');option.value=String(i);option.textContent=String(i);jump.append(option)}}jump.value=String(page);
 set('pageTotal','/ '+pages);$('previous').disabled=page<=1;$('next').disabled=page>=pages;
 document.querySelectorAll('.stat').forEach(b=>{const active=b.dataset.filter===filter;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active))})
}
function resetPage(){page=1;render()}
$('search').addEventListener('input',resetPage);$('availability').addEventListener('change',resetPage);$('sort').addEventListener('change',resetPage);
document.querySelectorAll('.stat').forEach(b=>b.addEventListener('click',()=>{$('availability').value=b.dataset.filter;resetPage()}));
$('resetFilters').addEventListener('click',()=>{$('search').value='';$('availability').value='all';$('sort').value='original';cols.forEach(c=>visible.add(c.key));$('columnOptions').querySelectorAll('input').forEach(i=>i.checked=true);resetPage()});
$('pageSize').addEventListener('change',()=>{pageSize=Number($('pageSize').value);resetPage()});$('pageNumber').addEventListener('change',()=>{page=Number($('pageNumber').value);render()});$('previous').addEventListener('click',()=>{page=Math.max(1,page-1);render()});$('next').addEventListener('click',()=>{page++;render()});
const csvCell=v=>{v=String(v??'');if(/^[=+\-@\t\r]/.test(v))v="'"+v;return '"'+v.replaceAll('"','""')+'"'};
$('download').addEventListener('click',()=>{const shown=cols.filter(c=>visible.has(c.key)),lines=[shown.map(c=>csvCell(c.label)).join(','),...filtered.map(r=>shown.map(c=>csvCell(r[c.key])).join(','))];const url=URL.createObjectURL(new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='sp-pharmaceuticals-stock-'+(data.lastUpdated||'pending')+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
$('langEn').addEventListener('click',()=>changeLanguage('en'));$('langHi').addEventListener('click',()=>changeLanguage('hi'));applyLanguage();