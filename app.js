'use strict';
const data=window.PHARMACY_DATA,$=id=>document.getElementById(id);
const set=(id,v)=>{if(v!==null&&v!==undefined&&v!=='')$(id).textContent=v};
set('holder',data.licenceHolder);set('pharmacistName',data.pharmacist.name);set('registration',data.pharmacist.registration);set('hours',data.hours);
if(data.pharmacist.photo){const img=document.createElement('img');img.alt='Registered pharmacist photograph';img.src=data.pharmacist.photo;img.onload=()=> $('photo').replaceChildren(img)}
const menu=$('menu'),nav=$('navlinks');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');menu.textContent='☰';nav.classList.remove('open')}
menu.addEventListener('click',()=>{if(menu.getAttribute('aria-expanded')==='true')return closeMenu();menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close menu');menu.textContent='×';nav.classList.add('open')});
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();$('columnPicker').open=false}});
const sections=[...document.querySelectorAll('main section[id]')];
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}},{rootMargin:'-15% 0px -55% 0px'});sections.forEach(s=>observer.observe(s))}
const stock=Array.isArray(data.stock)?data.stock:[], cols=Array.isArray(data.stockColumns)?data.stockColumns:[];
const available=r=>typeof r.quantity==='number'?(r.quantity>0?'in':'out'):'unknown';
const hasQuantity=cols.some(c=>c.key==='quantity'), nameKey=cols.find(c=>c.key==='name')?.key;
const hospital=data.pharmacyType==='hospital';
if(hospital)set('priceInfo','Hospital/in-patient pharmacy: manufacturer, brand, generic name, PTR and PTC are published with stock.');else if(data.pharmacyType==='retail')$('priceInfo').parentElement.hidden=true;
$('filters').hidden=!stock.length;$('stockSummary').hidden=!stock.length||!hasQuantity;$('availability').hidden=!hasQuantity;$('download').disabled=!stock.length;
if(data.lastUpdated&&/^\d{4}-\d{2}-\d{2}$/.test(data.lastUpdated)){
 const date=new Date(data.lastUpdated+'T00:00:00+05:30');
 if(!Number.isNaN(+date)){const formatted=new Intl.DateTimeFormat('en-IN',{dateStyle:'medium',timeZone:'Asia/Kolkata'}).format(date);set('lastUpdated',formatted);set('quickStock',formatted);const age=(Date.now()-date)/86400000;const fresh=age>=0&&age<8;set('stockStatus',fresh?'Published':'Review due');if(fresh)$('stockStatus').classList.replace('pending','current')}
}
set('totalCount',stock.length);set('inCount',stock.filter(r=>available(r)==='in').length);set('outCount',stock.filter(r=>available(r)==='out').length);
const visible=new Set(cols.map(c=>c.key)), required=new Set(['name',...(hospital?['generic','manufacturer','ptr','ptc']:[])]);
for(const c of cols){const label=document.createElement('label'),input=document.createElement('input');input.type='checkbox';input.checked=true;input.disabled=required.has(c.key);input.addEventListener('change',()=>{if(input.checked)visible.add(c.key);else visible.delete(c.key);page=1;render()});label.append(input,document.createTextNode(c.label));$('columnOptions').append(label)}
const pageSize=20;let page=1, filtered=[];
function render(){
 const q=$('search').value.trim().toLocaleLowerCase(),filter=$('availability').value,order=$('sort').value;
 filtered=stock.filter(r=>cols.some(c=>String(r[c.key]??'').toLocaleLowerCase().includes(q))&&(!hasQuantity||filter==='all'||available(r)===filter));
 if(order!=='original')filtered.sort((a,b)=>String(a[nameKey]??'').localeCompare(String(b[nameKey]??''),'en',{numeric:true})*(order==='za'?-1:1));
 const pages=Math.max(1,Math.ceil(filtered.length/pageSize));page=Math.min(page,pages);
 const shown=cols.filter(c=>visible.has(c.key));
 $('columns').replaceChildren();for(const c of shown){const th=document.createElement('th');th.scope='col';th.textContent=c.label;$('columns').append(th)}
 $('rows').replaceChildren();for(const r of filtered.slice((page-1)*pageSize,page*pageSize)){const tr=document.createElement('tr');for(const c of shown){const td=document.createElement('td');td.dataset.label=c.label;td.textContent=r[c.key]??'—';tr.append(td)}$('rows').append(tr)}
 $('tableWrap').hidden=!filtered.length;$('empty').hidden=!!filtered.length;$('pendingAction').hidden=!!stock.length;
 $('empty').querySelector('h3').textContent=stock.length?'No matching medicines':'No stock published yet';
 $('empty').querySelector('p').textContent=stock.length?'Try a different medicine name or reset the filters.':'Weekly medicine stock will appear here once the pharmacy uploads its actual inventory.';
 set('count',filtered.length+' of '+stock.length+' records');$('pagination').hidden=pages<=1;set('pageNumber',page+' / '+pages);$('previous').disabled=page<=1;$('next').disabled=page>=pages;
 document.querySelectorAll('.stat').forEach(b=>{const active=b.dataset.filter===filter;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active))})
}
function resetPage(){page=1;render()}
$('search').addEventListener('input',resetPage);$('availability').addEventListener('change',resetPage);$('sort').addEventListener('change',resetPage);
document.querySelectorAll('.stat').forEach(b=>b.addEventListener('click',()=>{$('availability').value=b.dataset.filter;resetPage()}));
$('resetFilters').addEventListener('click',()=>{$('search').value='';$('availability').value='all';$('sort').value='original';cols.forEach(c=>visible.add(c.key));$('columnOptions').querySelectorAll('input').forEach(i=>i.checked=true);resetPage()});
$('previous').addEventListener('click',()=>{page--;render()});$('next').addEventListener('click',()=>{page++;render()});
const csvCell=v=>{v=String(v??'');if(/^[=+\-@\t\r]/.test(v))v="'"+v;return '"'+v.replaceAll('"','""')+'"'};
$('download').addEventListener('click',()=>{const shown=cols.filter(c=>visible.has(c.key)),lines=[shown.map(c=>csvCell(c.label)).join(','),...filtered.map(r=>shown.map(c=>csvCell(r[c.key])).join(','))];const url=URL.createObjectURL(new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='sp-pharmaceuticals-stock-'+(data.lastUpdated||'pending')+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
render();