'use strict';
const root=document.documentElement,theme=document.querySelector('.theme-toggle');
function themeLabel(){const light=root.dataset.theme==='light';theme.setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode');theme.querySelector('span').textContent=light?'☾':'☼';document.querySelector('meta[name=theme-color]').content=light?'#faf9f4':'#191917'}
function syncThemePhotos(){const key=root.dataset.theme==='light'?'lightSrc':'darkSrc';document.querySelectorAll('img[data-light-src][data-dark-src]').forEach(img=>{const src=img.dataset[key];if(img.getAttribute('src')!==src)img.src=src})}
syncThemePhotos();themeLabel();theme.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('rugitup-theme-gold',root.dataset.theme)}catch{}themeLabel();syncThemePhotos();if(viewer.open&&photos.length)show(current)});
const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation menu')}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});
const photos=[...document.querySelectorAll('.photo')],viewer=document.querySelector('#viewer'),large=document.querySelector('#large'),status=document.querySelector('#photo-status'),prev=document.querySelector('#prev-photo'),next=document.querySelector('#next-photo');let current=0,opener=null,startX=0;
function show(i){current=Math.max(0,Math.min(photos.length-1,i));const img=photos[current].querySelector('img');large.src=img.src;large.alt=img.alt;large.className=img.className;status.textContent=(current+1)+' of '+photos.length;prev.disabled=current===0;next.disabled=current===photos.length-1}
photos.forEach((b,i)=>b.addEventListener('click',()=>{opener=b;show(i);viewer.showModal();document.body.classList.add('viewer-open');document.querySelector('#close-photo').focus()}));
prev.addEventListener('click',()=>show(current-1));next.addEventListener('click',()=>show(current+1));document.querySelector('#close-photo').addEventListener('click',()=>viewer.close());viewer.addEventListener('close',()=>{document.body.classList.remove('viewer-open');if(opener)opener.focus()});viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});viewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1)});large.addEventListener('touchstart',e=>{startX=e.changedTouches[0].clientX},{passive:true});large.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-startX;if(Math.abs(d)>45)show(current+(d<0?1:-1))},{passive:true});

document.querySelectorAll('.demo-form').forEach(form=>{
 const files=form.querySelector('input[type=file]'),out=form.querySelector('.status');
 function validateFiles(){if(!files)return true;const a=[...files.files],total=a.reduce((n,f)=>n+f.size,0),allowed=['image/jpeg','image/png','image/webp'];const error=total>10*1024*1024?'Your photos exceed 10 MB in total. Choose smaller files.':a.some(f=>!allowed.includes(f.type))?'Please choose JPG, PNG or WebP reference images.':'';files.setCustomValidity(error);form.querySelector('.file-status').textContent=error|| (a.length?a.length+' image'+(a.length===1?'':'s')+' selected.':'');return !error}
 if(files)files.addEventListener('change',validateFiles);
 form.addEventListener('submit',e=>{if(!validateFiles()||!form.reportValidity()){e.preventDefault();return}out.textContent='Submitting your request…';});
});
if(location.pathname==='/'||location.pathname==='/index.html'){
 const legacy={'#custom-orders':'/custom-order/','#contact':'/contact/','#contact-us':'/contact/','#shop':'/gallery/','#work':'/gallery/','#story':'/about/','#why':'/custom-order/'};
 function legacyRoute(){const target=legacy[location.hash];if(target)location.replace(target)}
 legacyRoute();window.addEventListener('hashchange',legacyRoute);
}
