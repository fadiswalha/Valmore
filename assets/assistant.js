(function(){
var PUBLIC=true,WA='';
try{var q=new URLSearchParams(location.search).get('assistant');if(q==='1')localStorage.setItem('vassist','1');if(q==='0')localStorage.removeItem('vassist');}catch(e){}
var on=PUBLIC;try{on=on||localStorage.getItem('vassist')==='1'}catch(e){}
if(!on)return;
var AR=document.documentElement.lang==='ar';
var T=AR?{btn:'اسأل فالمور',title:'مساعد فالمور',sub:'ذكاء اصطناعي · يجيب من محتوى موقعنا',hi:'مرحباً! أنا مساعد فالمور الذكي. اسألني عن باقاتنا وخدماتنا، أو عن خطوات تأسيس مدرسة في الإمارات.',ph:'اكتب سؤالك…',lead:'اترك بياناتك',note:'قد يخطئ الذكاء الاصطناعي. للقرارات احجز استشارة.',err:'عذراً، تعذّر الرد الآن. يمكنك المحاولة لاحقاً أو التواصل معنا عبر صفحة تواصل معنا.',off:'المساعد غير متاح حالياً. تواصل معنا عبر صفحة تواصل معنا.',chips:['ما الباقة المناسبة لمشروعي؟','كم يستغرق ترخيص مدرسة جديدة؟','كيف تُحتسب أتعابكم؟','هل يمكنكم إدارة مدرستي؟'],
 lf:{name:'الاسم',email:'البريد الإلكتروني',phone:'رقم الهاتف (اختياري)',stage:'مرحلة المشروع',stages:['أدرس الفكرة','لدي أرض أو تمويل','المدرسة قيد الإنشاء','مدرسة قائمة'],send:'إرسال',ok:'شكراً! وصلتنا بياناتك وسنتواصل معك خلال يومي عمل.',bad:'يرجى إدخال اسم وبريد إلكتروني صحيح.'}}
:{btn:'Ask Valmore',title:'Valmore assistant',sub:'AI · answers from our website',hi:"Hello! I'm Valmore's AI assistant. Ask me about our packages and services, or how to set up a school in the UAE.",ph:'Type your question…',lead:'Leave your details',note:'AI can make mistakes. For decisions, book a consultation.',err:'Sorry, I could not reply just now. Please try again later, or reach us through the Contact page.',off:'The assistant is not available right now. Please reach us through the Contact page.',chips:['Which package fits my project?','How long does a new school permit take?','How do your fees work?','Can you run my school?'],
 lf:{name:'Name',email:'Email',phone:'Phone (optional)',stage:'Project stage',stages:['Exploring the idea','I have land or funding','School under construction','Existing school'],send:'Send',ok:"Thank you! We have your details and will contact you within two working days.",bad:'Please enter your name and a valid email.'}};
var ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>';
var SEND='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
function el(h){var d=document.createElement('div');d.innerHTML=h.trim();return d.firstChild}
var btn=el('<button class="va-btn" type="button" aria-expanded="false" aria-controls="vaPanel"><b class="va-ic"><img src="/assets/valmore-icon-reversed.png" alt=""></b><span><em>'+T.btn+'</em></span></button>');
var panel=el('<div class="va-panel" id="vaPanel" role="dialog" aria-label="'+T.title+'"><div class="va-head"><img src="/assets/valmore-icon-reversed.png" alt=""><div><b>'+T.title+'</b><small>'+T.sub+'</small></div><button class="va-x" type="button" aria-label="Close">×</button></div><div class="va-log" aria-live="polite"></div><div class="va-in"><textarea rows="1" maxlength="1200" placeholder="'+T.ph+'" aria-label="'+T.ph+'"></textarea><button class="va-send" type="button" aria-label="Send">'+SEND+'</button></div><div class="va-foot"><span>'+T.note+'</span><button type="button" class="va-lb">'+T.lead+'</button></div></div>');
document.body.appendChild(btn);document.body.appendChild(panel);
if(true){var wt=AR?'مرحباً فالمور، أود مناقشة مشروع مدرسة.':'Hello Valmore, I would like to discuss a school project.';var wa=el('<a class="va-wa"'+(WA?' target="_blank" rel="noopener"':'')+' href="'+(WA?'https://wa.me/'+WA+'?text='+encodeURIComponent(wt):(AR?'/ar/contact':'/contact'))+'" aria-label="WhatsApp"><b class="va-ic"><svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7a.6.6 0 0 0 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8.9 3.9.8a3.3 3.3 0 0 0 2.2-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.4z"/></svg></b><span><em>'+(AR?'واتساب':'WhatsApp us')+'</em></span></a>');document.body.appendChild(wa)}
var log=panel.querySelector('.va-log'),ta=panel.querySelector('textarea'),send=panel.querySelector('.va-send');
var hist=[];try{hist=JSON.parse(sessionStorage.getItem('vahist')||'[]')}catch(e){}
function save(){try{sessionStorage.setItem('vahist',JSON.stringify(hist.slice(-30)))}catch(e){}}
function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function fmt(s){return esc(s).replace(/https?:\/\/(?:www\.)?valmore\.ae(\/[^\s<)]*)?/g,function(m,p){p=(p||'/').replace(/[.,;:]+$/,'');var tail=m.slice(m.indexOf(p)+p.length);if(AR&&p.indexOf('/ar')!==0&&p!=='/')p='/ar'+p;return '<a href="'+p+'">'+(AR?'افتح الصفحة':(p==='/'?'valmore.ae':p.replace(/^\/(ar\/)?/,'').replace(/[#?].*$/,'').replace(/[-\/]/g,' ')))+'</a>'+tail})}
function add(role,text){var d=el('<div class="va-m '+(role==='user'?'u':'b')+'"></div>');d.innerHTML=fmt(text);log.appendChild(d);log.scrollTop=log.scrollHeight;return d}
function chips(){var c=el('<div class="va-chips"></div>');T.chips.forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=function(){c.remove();ask(t)};c.appendChild(b)});log.appendChild(c)}
function render(){log.innerHTML='';add('assistant',T.hi);hist.forEach(function(m){add(m.role,m.content)});if(!hist.length)chips()}
var busy=false;
function ask(q){q=(q||'').trim();if(!q||busy)return;busy=true;send.disabled=true;var c=log.querySelector('.va-chips');if(c)c.remove();
 hist.push({role:'user',content:q});save();add('user',q);ta.value='';
 var t=add('assistant','');t.innerHTML='<span class="va-typing"><i></i><i></i><i></i></span>';
 fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:hist,lang:AR?'ar':'en',page:location.pathname})})
 .then(function(r){return r.json().then(function(j){return{s:r.status,j:j}})})
 .then(function(x){if(x.j&&x.j.ok&&x.j.reply){t.innerHTML=fmt(x.j.reply);hist.push({role:'assistant',content:x.j.reply});save()}else{t.innerHTML=fmt(x.s===503?T.off:T.err);hist.pop();save()}})
 .catch(function(){t.innerHTML=fmt(T.err);hist.pop();save()})
 .then(function(){busy=false;send.disabled=false;log.scrollTop=log.scrollHeight;ta.focus()})}
function lead(){if(log.querySelector('.va-lead'))return;var L=T.lf;
 var f=el('<form class="va-lead"><input name="name" required placeholder="'+L.name+'" autocomplete="name"><input name="email" type="email" required placeholder="'+L.email+'" autocomplete="email"><div class="row"><input name="phone" placeholder="'+L.phone+'" autocomplete="tel"><select name="stage" aria-label="'+L.stage+'"><option value="">'+L.stage+'</option>'+L.stages.map(function(s){return '<option>'+s+'</option>'}).join('')+'</select></div><button type="submit">'+L.send+'</button></form>');
 log.appendChild(f);log.scrollTop=log.scrollHeight;f.querySelector('input').focus();
 f.onsubmit=function(e){e.preventDefault();var fd=new FormData(f),o={};fd.forEach(function(v,k){o[k]=String(v)});
  if(!o.name||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(o.email)){alert(L.bad);return}
  o.transcript=hist.map(function(m){return(m.role==='user'?'Visitor: ':'Assistant: ')+m.content}).join('\n\n').slice(-4800);
  var b=f.querySelector('button');b.disabled=true;
  fetch('/api/form-submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind:'chat',lang:AR?'ar':'en',page:location.pathname,fields:o})})
  .then(function(r){return r.json()}).then(function(j){if(j.ok){f.remove();add('assistant',L.ok)}else{b.disabled=false;alert(T.err)}}).catch(function(){b.disabled=false;alert(T.err)})}}
function open(v){panel.classList.toggle('open',v);btn.setAttribute('aria-expanded',v?'true':'false');var d=btn.querySelector('.va-dot');if(d)d.remove();if(v){if(!log.childNodes.length)render();setTimeout(function(){ta.focus()},150)}}
btn.onclick=function(){open(!panel.classList.contains('open'))};
panel.querySelector('.va-x').onclick=function(){open(false);btn.focus()};
send.onclick=function(){ask(ta.value)};
ta.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();ask(ta.value)}});
ta.addEventListener('input',function(){ta.style.height='44px';ta.style.height=Math.min(ta.scrollHeight,110)+'px';ta.style.overflowY=ta.scrollHeight>110?'auto':'hidden'});
panel.querySelector('.va-lb').onclick=lead;
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&panel.classList.contains('open'))open(false)});
})();