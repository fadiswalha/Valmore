(function(){var xs=[].slice.call(document.querySelectorAll('.jx'));if(!xs.length)return;
function fit(){xs.forEach(function(x){var s=x.clientWidth/1600;x.firstElementChild.style.transform='scale('+s+')';if(x.dir==='rtl'){x.firstElementChild.style.left='auto';x.firstElementChild.style.right='0';x.firstElementChild.style.transformOrigin='100% 0'}})}
fit();addEventListener('resize',fit);
if(!('IntersectionObserver' in window)){xs.forEach(function(x){x.classList.add('play')});return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('play');io.unobserve(e.target)}})},{threshold:.25});
xs.forEach(function(x){io.observe(x)});})();