/*
  Arya Vansh portfolio: page behaviour.
  - Routing: each page is a <template id="t-NAME"> in index.html, swapped into #view by the URL hash (#/about, #/threads ...).
  - Theme: dark/light button, saved in localStorage ("av-theme") so it stays on every page and visit.
  - Image viewer: click a gallery image to enlarge, Esc or Close to leave.
  - Motion: scroll reveal, header hides on scroll down, progress bar. Skipped if reduced motion is on.
*/
(function(){
var root=document.documentElement, view=document.getElementById('view'), lb=document.getElementById('lb');
root.classList.add('js');
// Reduced-motion users get a gentle fade only (see motion.css), never fully static pages.
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var routes=['home','about','threads','solvo-homes','crisis-response','task-management','the-face','tourism','kaunsumerism'];
function routeName(){var h=location.hash.replace(/^#\/?/,'').split('?')[0];if(h===''||h==='work')return 'home';return routes.indexOf(h)>-1?h:'home'}
// theme: saved in localStorage so it stays across pages and visits
var meta=document.querySelector('meta[name=theme-color]');
function setTheme(t,save){root.setAttribute('data-theme',t);if(meta)meta.content=t==='light'?'#f5f2ea':'#0d0d0e';if(save){try{localStorage.setItem('av-theme',t)}catch(e){}}}
setTheme(root.getAttribute('data-theme'),false);
document.getElementById('theme').addEventListener('click',function(){setTheme(root.getAttribute('data-theme')==='light'?'dark':'light',true)});
// render a route
var first=true;
function render(){
  var n=routeName(), t=document.getElementById('t-'+n);
  view.innerHTML=t.innerHTML;
  var links=document.querySelectorAll('.nav nav a');
  links.forEach(function(a){a.classList.remove('on')});
  var cur=n==='home'?'#/work':(n==='about'?'#/about':null);
  if(cur){var a=document.querySelector('.nav nav a[href="'+cur+'"]');if(a)a.classList.add('on')}
  document.title=(n==='home'?'':(titleOf()+' | '))+'Arya Vansh, UX/UI designer';
  window.scrollTo(0,0);
  reveal();
}
function titleOf(){var h=view.querySelector('h1');return h?h.textContent.trim().slice(0,70):''}
function swap(){
  if(first){first=false;render();return}
  view.classList.add('leaving');
  setTimeout(function(){render();view.classList.remove('leaving');view.classList.add('entering');requestAnimationFrame(function(){requestAnimationFrame(function(){view.classList.remove('entering')})})},380);
}
// scroll reveal
var io=null;
function reveal(){
  if(io)io.disconnect();
  var sel='.pc,.abc,.stat,.sec,.g,.steps li,.stats,.nextc,.statement,.tags,.heroimg,.work .wh,.end .big,.end .btn,.end .small,.facts>div,.k';
  var els=[].slice.call(view.querySelectorAll(sel)).filter(function(e){return !e.closest('[data-r]')});
  var footer=document.querySelector('footer.end');
  if(footer)[].slice.call(footer.children).forEach(function(c){els.push(c)});
  els.forEach(function(e,i){e.setAttribute('data-r','');var sib=e.parentElement?[].indexOf.call(e.parentElement.children,e):0;e.style.setProperty('--d',(Math.min(sib,6)*0.1)+'s')});
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('rv')});return}
  io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('rv');io.unobserve(en.target)}})},{rootMargin:'0px 0px -10% 0px',threshold:.08});
  els.forEach(function(e){io.observe(e)});
}
// lightbox
view.addEventListener('click',function(e){
  var g=e.target.closest('.g');
  if(!g)return;
  var img=g.querySelector('img');if(!img)return;
  e.preventDefault();
  var old=lb.querySelector('img');if(old)old.remove();
  var big=document.createElement('img');big.src=img.currentSrc||img.src;big.alt=img.alt||'';
  lb.insertBefore(big,lb.firstChild);lb.classList.add('on');document.body.style.overflow='hidden';
});
function closeLb(){lb.classList.remove('on');document.body.style.overflow=''}
lb.addEventListener('click',function(e){if(e.target===lb||e.target.tagName==='BUTTON')closeLb()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeLb()});
// header hide on scroll down, progress bar
var nav=document.querySelector('.nav'),bar=document.getElementById('progress'),lastY=0,tick=false;
window.addEventListener('scroll',function(){
  if(tick)return;tick=true;
  requestAnimationFrame(function(){
    var y=window.scrollY,h=document.documentElement.scrollHeight-window.innerHeight;
    bar.style.transform='scaleX('+(h>0?Math.min(1,y/h):0)+')';
    if(true){if(y>lastY+6&&y>240)nav.classList.add('hide');else if(y<lastY-6||y<80)nav.classList.remove('hide')}
    lastY=y;tick=false;
  });
},{passive:true});
// "Contact" in the nav: go home (if needed) and scroll to the contact section
function toContact(){var f=document.getElementById('contact');if(f)f.scrollIntoView({behavior:'smooth',block:'start'})}
document.addEventListener('click',function(e){var c=e.target.closest('[data-contact]');if(!c)return;e.preventDefault();
  if(location.hash===''||location.hash==='#/'||location.hash==='#/home'){toContact()}else{location.hash='#/';setTimeout(toContact,900)}});
// contact form: send through Web3Forms, fall back to a mailto draft if it fails
document.addEventListener('submit',function(e){var f=e.target;if(f.id!=='cf')return;e.preventDefault();
  var m=document.getElementById('fmsg'),d=new FormData(f);m.textContent='Sending...';
  fetch(f.action,{method:'POST',headers:{Accept:'application/json'},body:d}).then(function(r){return r.json()}).then(function(j){
    if(j.success){m.textContent='Sent. Thank you.';f.reset()}else throw 0
  }).catch(function(){
    m.innerHTML='Could not send. <a href="mailto:aryavansh000@gmail.com?subject='+encodeURIComponent('Portfolio contact')+'&body='+encodeURIComponent((d.get('message')||'')+'\n\n'+(d.get('name')||'')+' '+(d.get('email')||''))+'">Email me instead</a>'
  })});
window.addEventListener('hashchange',swap);
swap();
})();
