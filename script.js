(function(){
'use strict';
// قائمة الجوال
var burger=document.getElementById('burger'),links=document.getElementById('navLinks');
if(burger&&links){burger.addEventListener('click',function(){
var o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.textContent=o?'✕':'☰';});
links.addEventListener('click',function(e){if(e.target.tagName==='A'){links.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.textContent='☰';}});}
// ظهور عند التمرير
var rv=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});rv.forEach(function(el){io.observe(el);});}
else{rv.forEach(function(el){el.classList.add('in');});}
// صور احتياطية
document.querySelectorAll('img').forEach(function(img){img.addEventListener('error',function(){img.style.visibility='hidden';});});
// تصفية النداءات
var chips=document.querySelectorAll('.chip[data-f]');
chips.forEach(function(c){c.addEventListener('click',function(){
chips.forEach(function(x){x.classList.remove('on');});c.classList.add('on');
var f=c.dataset.f;
document.querySelectorAll('.req').forEach(function(card){card.classList.toggle('hidden',f!=='all'&&card.dataset.blood!==f);});
var any=document.querySelectorAll('.req:not(.hidden)').length;var em=document.getElementById('empty');if(em)em.classList.toggle('hidden',any>0);});});
// صفحة المشاركة
var form=document.getElementById('regForm');
if(form){
var KEY='warid_entries',mode='donor';
var qs=new URLSearchParams(location.search);
var tabs=document.querySelectorAll('[data-mode]');
function setMode(m){mode=m;tabs.forEach(function(t){var on=t.dataset.mode===m;t.classList.toggle('alt',!on);t.setAttribute('aria-pressed',on);});
document.getElementById('formTitle').textContent=m==='donor'?'التسجيل كمتبرع بالدم':'نشر نداء استغاثة لمريض';
document.getElementById('submitBtn').textContent=m==='donor'?'سجّلني كمتبرع':'انشر النداء';}
tabs.forEach(function(t){t.addEventListener('click',function(){setMode(t.dataset.mode);});});
if(qs.get('mode')==='request')setMode('request');else setMode('donor');
if(qs.get('blood'))document.getElementById('blood').value=qs.get('blood');
if(qs.get('hospital'))document.getElementById('place').value=qs.get('hospital');
function load(){try{return JSON.parse(localStorage.getItem(KEY))||[];}catch(e){return [];}}
function save(a){try{localStorage.setItem(KEY,JSON.stringify(a));}catch(e){}}
function render(){
var box=document.getElementById('entries'),a=load();box.textContent='';
if(!a.length){var p=document.createElement('p');p.className='meta';p.textContent='لا توجد تسجيلات بعد. أرسل النموذج لتظهر هنا.';box.appendChild(p);return;}
a.forEach(function(x){
var c=document.createElement('div');c.className='card entry';
var l=document.createElement('div');
var h=document.createElement('h3');h.textContent=x.name+' — '+(x.type==='donor'?'متبرع':'نداء استغاثة');
var m=document.createElement('p');m.className='meta';m.textContent='الفصيلة: '+x.blood+' | الهاتف: '+x.phone+' | المكان: '+x.place+' | المرجع: '+x.ref;
l.appendChild(h);l.appendChild(m);
if(x.notes){var n=document.createElement('p');n.textContent=x.notes;l.appendChild(n);}
var d=document.createElement('button');d.className='del';d.type='button';d.textContent='حذف';
d.addEventListener('click',function(){save(load().filter(function(y){return y.ref!==x.ref;}));render();});
c.appendChild(l);c.appendChild(d);box.appendChild(c);});}
function fail(id,msg){var el=document.getElementById(id);el.classList.add('invalid');document.getElementById(id+'Err').textContent=msg;return false;}
function clear(){form.querySelectorAll('input,select,textarea').forEach(function(e){e.classList.remove('invalid');});form.querySelectorAll('.err').forEach(function(e){e.textContent='';});}
form.addEventListener('submit',function(e){
e.preventDefault();clear();var ok=true;
var name=document.getElementById('name').value.trim(),phone=document.getElementById('phone').value.replace(/[\s.\-]/g,''),
blood=document.getElementById('blood').value,place=document.getElementById('place').value.trim(),notes=document.getElementById('notes').value.trim();
if(name.length<3)ok=fail('name','أدخل الاسم الكامل (3 أحرف على الأقل).');
if(!/^(0|\+213|00213)[567]\d{8}$/.test(phone))ok=fail('phone','رقم هاتف غير صحيح. مثال: 0555123456');
if(!blood)ok=fail('blood','اختر فصيلة الدم.');
if(place.length<2)ok=fail('place','أدخل المستشفى أو الحي.');
if(!ok)return;
var ref='WR-'+Date.now().toString(36).toUpperCase()+Math.random().toString(36).slice(2,5).toUpperCase();
var a=load();a.unshift({type:mode,name:name,phone:phone,blood:blood,place:place,notes:notes,ref:ref});save(a);
document.getElementById('refCode').textContent=ref;
var cf=document.getElementById('confirm');cf.classList.add('show');cf.scrollIntoView({behavior:'smooth',block:'center'});
form.reset();setMode(mode);render();});
render();}
})();