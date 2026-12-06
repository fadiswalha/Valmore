(function(){
var d=document,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
// header border on scroll
var h=d.querySelector('.vhdr');if(h){var f=function(){h.classList.toggle('scrolled',scrollY>10)};addEventListener('scroll',f,{passive:true});f();}
// page head: gold river that draws itself
var ph=d.querySelector('.vhdr + section');
if(ph&&!ph.querySelector('form')){ph.classList.add('vph');
 ph.insertAdjacentHTML('beforeend','<svg class="vriver" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path class="t" d="M-20 70 C 260 30, 460 88, 760 56 S 1180 14, 1460 38"/><path class="r" d="M-20 80 C 240 36, 470 96, 780 64 S 1190 22, 1460 46"/></svg>');
 [].forEach.call(ph.querySelectorAll('.vriver path'),function(p){var L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=reduce?0:L;});
 [].forEach.call(ph.querySelectorAll(':scope > div > *'),function(el,i){el.classList.add('vin');el.style.animationDelay=(i*90)+'ms'});}
// arrows that nudge on hover
[].forEach.call(d.querySelectorAll('section a'),function(a){var n=a.lastChild;if(n&&n.nodeType===3){var m=n.nodeValue.match(/^(.*?)(\s*)([→←])\s*$/);if(m){n.nodeValue=m[1]+m[2];var s=d.createElement('span');s.className='vgo';s.setAttribute('aria-hidden','true');s.textContent=m[3];a.appendChild(s);a.classList.add('vgo-a');}}});
// cards that lift
[].forEach.call(d.querySelectorAll('section a, section div'),function(el){var st=el.getAttribute('style')||'';
 if(/border(-top)?:\s*\d/.test(st)&&/(background: #FFFFFF|border-radius)/.test(st)&&el.offsetHeight>110&&el.offsetWidth<900&&el.tagName==='A')el.classList.add('vlift');});
// reveal on scroll
if(reduce||!('IntersectionObserver' in window))return;
var targets=[];
[].forEach.call(d.querySelectorAll('section'),function(sec){if(sec===ph||sec.closest('form')||sec.querySelector('form'))return;
 var wrap=sec.firstElementChild;if(!wrap)return;
 [].forEach.call(wrap.children,function(c){
  var kids=c.children,ds=getComputedStyle(c).display,grid=kids.length>1&&kids.length<=12&&(ds.indexOf('flex')>-1||ds.indexOf('grid')>-1);
  if(grid&&kids.length>1){[].forEach.call(kids,function(k,i){k.classList.add('vrv');k.style.transitionDelay=Math.min(i,6)*80+'ms';targets.push(k)})}
  else{c.classList.add('vrv');targets.push(c)}});});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px'});
targets.forEach(function(t){var r=t.getBoundingClientRect();if(r.top<innerHeight*.94){t.classList.add('in','now')}else io.observe(t)});
})();