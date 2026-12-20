'use strict';
const data=window.PHARMACY_DATA;
const $=id=>document.getElementById(id);
const set=(id,value)=>{if(value!==null && value!==undefined && value!=='') $(id).textContent=value};
set('holder',data.licenceHolder);set('pharmacistName',data.pharmacist.name);set('registration',data.pharmacist.registration);function contactLink(id,value,href){if(!value)return;const a=document.createElement('a');a.href=href;a.textContent=value;$(id).replaceChildren(a)}
contactLink('phone',data.phone,'tel:+91'+data.phone.replace(/\D/g,''));contactLink('email',data.email,'mailto:'+data.email);set('hours',data.hours);
if(data.pharmacist.photo){const img=document.createElement('img');img.alt='Registered pharmacist photograph';img.src=data.pharmacist.photo;img.addEventListener('load',()=> $('photo').replaceChildren(img));}
const menu=$('menu'),nav=$('navlinks');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');menu.textContent=open?'×':'☰';nav.classList.toggle('open',open)});
nav.addEventListener('click',e=>{if(e.target.tagName==='A'&&menu.getAttribute('aria-expanded')==='true')menu.click()});
const verifiedStock=Array.isArray(data.stock)?data.stock:[];
const demo=verifiedStock.length===0&&!data.lastUpdated&&Array.isArray(data.sampleStock)&&data.sampleStock.length>0;
const stock=demo?data.sampleStock:verifiedStock;
$('download').disabled=verifiedStock.length===0;
if(!stock.length){set('stockFoot','Awaiting the pharmacy’s verified weekly stock.');}
$('stockSummary').hidden=!stock.length;
$('search').disabled=!stock.length;$('availability').disabled=!stock.length;$('resetFilters').disabled=!stock.length;
$('inventoryTable').hidden=!stock.length;
$('sampleNotice').hidden=!demo;
if(demo){$('download').disabled=true;set('stockFoot','Illustrative records only — no verified stock has been published.');set('stockStatus','Sample list');set('quickStock','Actual stock pending');}
if(data.lastUpdated && /^\d{4}-\d{2}-\d{2}$/.test(data.lastUpdated)){
 const date=new Date(data.lastUpdated+'T00:00:00+05:30');
 if(!Number.isNaN(+date)){
 const formatted=new Intl.DateTimeFormat('en-IN',{dateStyle:'medium',timeZone:'Asia/Kolkata'}).format(date);
 set('lastUpdated',formatted);set('quickStock',formatted);
 const age=(Date.now()-date)/86400000;const fresh=age>=0&&age<8;
 set('stockStatus',fresh?'Published':'Review due');if(fresh){$('stockStatus').classList.replace('pending','current')}
 }
}
const hospital=data.pharmacyType==='hospital';
if(hospital)set('priceInfo','Hospital or in-patient pharmacy: purchase price (PTR) and patient price (PTC) are included in the weekly stock register.');
if(data.pharmacyType==='retail')set('priceInfo','Retail pharmacy: hospital or in-patient price disclosure is not applicable to this register.');
const cols=[['name','Brand / medicine'],['generic','Generic name'],['manufacturer','Manufacturer'],['strength','Strength'],['form','Form'],['quantity','Quantity'],['availability','Availability']];
if(hospital)cols.push(['ptr','PTR (₹)'],['ptc','PTC (₹)']);
for(const [,label] of cols){const th=document.createElement('th');th.scope='col';th.textContent=label;$('columns').append(th)}
const available=r=>r.quantity==null||r.quantity===''||!Number.isFinite(Number(r.quantity))?'unknown':Number(r.quantity)>0?'in':'out';
function value(r,k){if(k==='availability'&&demo)return 'Sample only';if(k==='availability')return {in:'In stock',out:'Out of stock',unknown:'Not specified'}[available(r)];if(k==='quantity')return r.quantity==null||r.quantity===''?'—':String(r.quantity)+(r.unit?' '+r.unit:'');return r[k]===null||r[k]===undefined||r[k]===''?'—':String(r[k]);}
const stats=()=>{set('totalCount',stock.length);set('inCount',stock.filter(r=>available(r)==='in').length);set('outCount',stock.filter(r=>available(r)==='out').length)};
const syncFilters=()=>{document.querySelectorAll('.stock-stat').forEach(b=>{const active=b.dataset.filter===$('availability').value;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active))})};
function render(){syncFilters();const q=$('search').value.trim().toLowerCase();const filter=$('availability').value;const filtered=stock.filter(r=>['name','generic','manufacturer','strength','form'].some(k=>String(r[k]??'').toLowerCase().includes(q))&&(filter==='all'||available(r)===filter));$('rows').replaceChildren();for(const r of filtered){const tr=document.createElement('tr');for(const [k,label] of cols){const td=document.createElement('td');td.dataset.label=label;if(k==='availability'){const badge=document.createElement('span');badge.className='availability-badge '+(demo?'unknown':available(r));badge.textContent=value(r,k);td.append(badge)}else{td.textContent=value(r,k)}tr.append(td)}$('rows').append(tr)}$('empty').hidden=filtered.length>0;$('inventoryTable').hidden=filtered.length===0;$('pendingAction').hidden=stock.length>0;const emptyTitle=$('empty').querySelector('h3'),emptyText=$('empty').querySelector('p');emptyTitle.textContent=stock.length?'No matching medicines':'No stock published yet';emptyText.textContent=stock.length?'Try a different search or availability filter.':'Verified weekly medicine stock will appear here when supplied by the pharmacy.';$('count').textContent=filtered.length+' of '+stock.length+(demo?' sample records':' records');}
document.querySelectorAll('.stock-stat').forEach(b=>b.addEventListener('click',()=>{$('availability').value=b.dataset.filter;render()}));
$('resetFilters').addEventListener('click',()=>{$('search').value='';$('availability').value='all';render();$('search').focus()});
$('search').addEventListener('input',render);$('availability').addEventListener('change',render);stats();render();
const csvCell=v=>{v=String(v??'');if(/^[=+\-@]/.test(v))v="'"+v;return '"'+v.replaceAll('"','""')+'"'};
$('download').addEventListener('click',()=>{const lines=[cols.map(x=>csvCell(x[1])).join(','),...verifiedStock.map(r=>cols.map(([k])=>csvCell(value(r,k))).join(','))];const href=URL.createObjectURL(new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=href;a.download='sp-pharmaceuticals-stock-'+(data.lastUpdated||'pending')+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(href),1000)});
