(function(){
  var saved=localStorage.getItem('lang');
  var l=saved||((navigator.language||'en').toLowerCase().indexOf('uk')===0?'uk':'en');
  function set(x){document.documentElement.lang=x;localStorage.setItem('lang',x);
    document.querySelectorAll('.lang button').forEach(function(b){b.classList.toggle('on',b.dataset.set===x)});}
  document.addEventListener('DOMContentLoaded',function(){
    document.querySelectorAll('.lang button').forEach(function(b){b.onclick=function(){set(b.dataset.set)}});set(l);});
  document.documentElement.lang=l;
})();
