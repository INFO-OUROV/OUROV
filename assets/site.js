'use strict';
// Optional analytics integration: set a real GA4 ID in this file, only after reviewing privacy requirements.
const GA4_ID = '';
if (/^G-[A-Z0-9]+$/.test(GA4_ID)) {
  window.dataLayer=window.dataLayer||[]; window.gtag=function(){window.dataLayer.push(arguments)};
  window.gtag('js',new Date());window.gtag('config',GA4_ID);
  const script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(GA4_ID);document.head.append(script);
}
function track(name,params={}){if(typeof window.gtag==='function')window.gtag('event',name,params);}
const menu=document.querySelector('.menu'),nav=document.querySelector('#navlinks');
function closeMenu(){if(!menu||!nav)return;menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');nav.classList.remove('open');}
if(menu&&nav){menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');nav.classList.toggle('open',open);});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});document.addEventListener('click',e=>{if(!e.target.closest('.header'))closeMenu()});}
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;const href=a.getAttribute('href')||'';const event=a.dataset.event||(href.startsWith('https://wa.me/')?'whatsapp_click':href.startsWith('mailto:')?'email_click':href.startsWith('/contact/')?'contact_click':href.startsWith('/work/')?'portfolio_click':href.startsWith('/services/')?'service_click':'');if(event)track(event,{page_path:location.pathname});});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){document.documentElement.classList.add('motion-ready');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('pending');observer.unobserve(entry.target)}}),{rootMargin:'0px 0px 30px 0px',threshold:.06});document.querySelectorAll('.reveal').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('pending');observer.observe(el)}});}
const form=document.querySelector('#enquiryForm');
if(form){
 const serviceMap={'branding-agency-mumbai':'Brand strategy & identity','graphic-design-agency-mumbai':'Graphic design & social creative','ui-ux-design-agency-mumbai':'UI/UX & digital experience','web-development-agency-mumbai':'Website & app development'};
 const selected=new URLSearchParams(location.search).get('service');if(serviceMap[selected])form.elements.service.value=serviceMap[selected];
 const status=document.querySelector('#formStatus'),submit=form.querySelector('[type=submit]'),whatsapp=document.querySelector('#sendWhatsApp');
 function plain(){const f=new FormData(form);return ['Hello OUROV, I would like to discuss a project.','Name: '+(f.get('name')||''),'Email: '+(f.get('email')||''),'Phone: '+(f.get('phone')||''),'Service: '+(f.get('service')||''),'Details: '+(f.get('message')||'')].join('\n');}
 function wa(){return 'https://wa.me/917738433653?text='+encodeURIComponent(plain())}
 function fallback(){status.replaceChildren(document.createTextNode('Delivery could not be confirmed. Your details are still here. Please send using '));const link=document.createElement('a');link.href=wa();link.textContent='WhatsApp';status.append(link,document.createTextNode(' or '));const email=document.createElement('a');email.href='mailto:hello@ourov.in?subject='+encodeURIComponent('OUROV project enquiry')+'&body='+encodeURIComponent(plain());email.textContent='email';status.append(email,document.createTextNode('.'));}
 whatsapp.addEventListener('click',()=>{track('whatsapp_click',{page_path:location.pathname});location.href=wa()});
 let started=false;form.addEventListener('input',()=>{if(!started){started=true;track('form_start',{page_path:location.pathname})}});
 form.addEventListener('submit',async e=>{e.preventDefault();if(form.elements._honey.value)return;submit.disabled=true;status.textContent='Sending your enquiry…';const data=new FormData(form);data.set('_replyto',String(data.get('email')));const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),15000);try{const response=await fetch('https://formsubmit.co/ajax/hello@ourov.in',{method:'POST',headers:{Accept:'application/json'},body:data,signal:controller.signal});const result=await response.json();if(!response.ok||!(result.success===true||result.success==='true')||/activat|confirm your email/i.test(String(result.message||'')))throw new Error('Unconfirmed');status.textContent='Your enquiry was accepted by our form service. Thank you for getting in touch.';track('generate_lead',{method:'enquiry_form'});form.reset();started=false;}catch(err){track('form_error',{page_path:location.pathname});fallback();}finally{clearTimeout(timeout);submit.disabled=false;}});
}
