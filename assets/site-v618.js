'use strict';
const root=document.documentElement,theme=document.querySelector('.theme-toggle');
function themeLabel(){const light=root.dataset.theme==='light';theme.setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode');theme.querySelector('span').textContent=light?'☾':'☼';document.querySelector('meta[name=theme-color]').content=light?'#faf9f4':'#191917'}
function syncThemePhotos(){const key=root.dataset.theme==='light'?'lightSrc':'darkSrc';document.querySelectorAll('img[data-light-src][data-dark-src]').forEach(img=>{const src=img.dataset[key];if(img.getAttribute('src')!==src)img.src=src})}
syncThemePhotos();themeLabel();theme.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('rugitup-theme-gold',root.dataset.theme)}catch{}themeLabel();syncThemePhotos();if(viewer.open&&photos.length)show(current)});
const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
function closeMenu(){nav.classList.remove('open');document.querySelector('.header')?.classList.remove('menu-open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation menu')}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');document.querySelector('.header')?.classList.toggle('menu-open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});
const photos=[...document.querySelectorAll('.photo')],viewer=document.querySelector('#viewer'),large=document.querySelector('#large'),status=document.querySelector('#photo-status'),prev=document.querySelector('#prev-photo'),next=document.querySelector('#next-photo');let current=0,opener=null,startX=0;
function show(i){current=Math.max(0,Math.min(photos.length-1,i));const img=photos[current].querySelector('img');large.src=img.src;large.alt=img.alt;large.className=img.className;status.textContent=(current+1)+' of '+photos.length;prev.disabled=current===0;next.disabled=current===photos.length-1}
function lockViewerScroll(){const gutter=Math.max(0,window.innerWidth-root.clientWidth);document.body.style.setProperty('--viewer-scrollbar',gutter+'px');root.classList.add('viewer-open');document.body.classList.add('viewer-open')}
function unlockViewerScroll(){root.classList.remove('viewer-open');document.body.classList.remove('viewer-open');document.body.style.removeProperty('--viewer-scrollbar')}
photos.forEach((b,i)=>b.addEventListener('click',()=>{opener=b;show(i);lockViewerScroll();viewer.showModal();document.querySelector('#close-photo').focus({preventScroll:true})}));
prev.addEventListener('click',()=>show(current-1));next.addEventListener('click',()=>show(current+1));document.querySelector('#close-photo').addEventListener('click',()=>viewer.close());viewer.addEventListener('close',()=>{unlockViewerScroll();if(opener)opener.focus({preventScroll:true})});viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});viewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1)});large.addEventListener('touchstart',e=>{startX=e.changedTouches[0].clientX},{passive:true});large.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-startX;if(Math.abs(d)>45)show(current+(d<0?1:-1))},{passive:true});

document.querySelectorAll('.demo-form').forEach(form=>{
 const files=form.querySelector('input[type=file]'),out=form.querySelector('.status');
 function validateFiles(){if(!files)return true;const a=[...files.files],total=a.reduce((n,f)=>n+f.size,0),allowed=['image/jpeg','image/png','image/webp'];const error=total>10*1024*1024?'Your photos exceed 10 MB in total. Choose smaller files.':a.some(f=>!allowed.includes(f.type))?'Please choose JPG, PNG or WebP reference images.':'';files.setCustomValidity(error);form.querySelector('.file-status').textContent=error|| (a.length?a.length+' image'+(a.length===1?'':'s')+' selected.':'');return !error}
 if(files)files.addEventListener('change',validateFiles);
 form.addEventListener('submit',e=>{if(form.id==='custom-order-form'){validateFiles();return;}if(!validateFiles()||!form.reportValidity()){e.preventDefault();return;}out.textContent='Submitting your request…';});
});
if(location.pathname==='/'||location.pathname==='/index.html'){
 const legacy={'#custom-orders':'/custom-order/','#contact':'/contact/','#contact-us':'/contact/','#shop':'/gallery/','#work':'/gallery/','#story':'/about/','#why':'/custom-order/'};
 function legacyRoute(){const target=legacy[location.hash];if(target)location.replace(target)}
 legacyRoute();window.addEventListener('hashchange',legacyRoute);
}

const orderForm=document.querySelector('#custom-order-form');
let step=0,urls=[];
const steps=orderForm?[...orderForm.querySelectorAll('.order-step')]:[];
function updateOrderSummary(){const data=new FormData(orderForm);let dim=[data.get('width'),data.get('height')].filter(Boolean).join(' × ');document.querySelector('#order-summary').textContent='Your request: '+(data.get('design_style')||'Not sure yet')+' · '+(dim?dim+' '+data.get('units'):'Size to be discussed')+' · '+(data.get('budget')||'Budget to be discussed');}
function renderStep(focus=false){if(!orderForm)return;const guided=true;steps.forEach((el,i)=>{const hidden=guided&&i!==step;el.hidden=hidden;el.inert=hidden;el.setAttribute('aria-hidden',String(hidden))});const progress=orderForm.querySelector('.order-progress');progress.hidden=!guided;[...progress.children].forEach((li,i)=>{li.classList.toggle('active',i===step);li.classList.toggle('done',i<step);if(i===step)li.setAttribute('aria-current','step');else li.removeAttribute('aria-current')});document.querySelector('#step-back').hidden=!guided||step===0;document.querySelector('#step-next').hidden=!guided||step===3;document.querySelector('#step-submit').hidden=guided&&step!==3;document.querySelector('#order-summary').hidden=!guided;updateOrderSummary();if(focus&&guided)steps[step].querySelector('h2').focus({preventScroll:true})}
if(orderForm){
 const validate=(els)=>{for(const el of els){if(!el.checkValidity()){el.reportValidity();return false}}return true};
 const fields=stepEl=>[...stepEl.querySelectorAll('input,select,textarea')];
 document.querySelector('#step-next').addEventListener('click',()=>{if(validate(fields(steps[step]))){step=Math.min(3,step+1);renderStep(true)}});
 document.querySelector('#step-back').addEventListener('click',()=>{step=Math.max(0,step-1);renderStep(true)});
 orderForm.addEventListener('submit',e=>{
  if(step<3){e.preventDefault();document.querySelector('#step-next').click();return;}
  for(let i=0;i<steps.length;i++){const bad=fields(steps[i]).find(el=>!el.checkValidity());if(bad){e.preventDefault();step=i;renderStep();bad.reportValidity();return;}}
  const data=new FormData(orderForm),w=data.get('width'),h=data.get('height'),units=data.get('units');
  const dim=w&&h?w+' × '+h+' '+units:w?'Width: '+w+' '+units:h?'Height: '+h+' '+units:'';
  orderForm.elements.dimensions.value=dim;
  const status=orderForm.querySelector('.status');status.textContent='Submitting your request…';
 });
 const file=orderForm.querySelector('input[type=file]'),thumbs=orderForm.querySelector('.reference-thumbs');file.addEventListener('change',()=>{urls.forEach(URL.revokeObjectURL);urls=[];thumbs.replaceChildren();if(!file.validity.valid)return;for(const f of file.files){const url=URL.createObjectURL(f);urls.push(url);const img=document.createElement('img');img.src=url;img.alt=f.name;thumbs.append(img)}});
 orderForm.addEventListener('input',()=>{if(step===3)updateOrderSummary()});orderForm.noValidate=true;renderStep();
}


// Independent motion choices. The premium variant reveals content once, without scroll capture.
let entranceObserver;
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
function setupEntrances(){
 if(entranceObserver)entranceObserver.disconnect();
 document.querySelectorAll('.enter-on-view,.entered,.premium-enter,.premium-await').forEach(el=>el.classList.remove('enter-on-view','entered','premium-enter','premium-await'));
 if(motionPreference.matches||!('IntersectionObserver' in window))return;
 const premium=true;
 const items=[...document.querySelectorAll('main > .section,main > .gallery-grid,main > .closing,main > .about-full,main > .faq-list,main > .form-layout')];
 const targets=premium?items.flatMap(el=>{
  if(el.matches('.gallery-grid'))return [...el.children];
  if(el.matches('.section')&&!el.matches('.split'))return [...el.children].flatMap(c=>c.matches('.gallery-grid')?[...c.children]:[c]);
  if(el.matches('.about-full'))return [el];
  if(el.matches('.form-layout,.split'))return [...el.children];
  return [el];
 }):items;
 entranceObserver=new IntersectionObserver(entries=>{
  for(const e of entries){if(e.isIntersecting){e.target.classList.add(premium?'premium-enter':'entered');e.target.classList.remove('premium-await');entranceObserver.unobserve(e.target)}}
 },{threshold:0,rootMargin:'0px 0px -16px 0px'});
 targets.forEach((el,i)=>{
  const r=el.getBoundingClientRect();
  if(premium)el.style.setProperty('--reveal-delay',((i%3)*65)+'ms');
  if(r.bottom<=0)return;
  if(r.top<innerHeight-16)el.classList.add(premium?'premium-enter':'entered');
  else{el.classList.add(premium?'premium-await':'enter-on-view');entranceObserver.observe(el)}
 });
}
motionPreference.addEventListener?.('change',setupEntrances);
setupEntrances();
