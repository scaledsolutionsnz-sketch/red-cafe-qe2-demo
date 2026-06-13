/* Red Cafe QE2 — interactions */
(function(){
  // Intro overlay
  window.addEventListener('load',function(){
    var intro=document.getElementById('intro');
    if(intro){setTimeout(function(){intro.classList.add('gone')},1150);}
  });

  // Nav scroll state
  var shell=document.querySelector('.nav-shell');
  function onScroll(){if(shell){shell.classList.toggle('scrolled',window.scrollY>40);}}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  // Mobile nav
  var toggle=document.querySelector('.nav-toggle');
  var links=document.querySelector('.nav-links');
  if(toggle&&links){
    toggle.addEventListener('click',function(){links.classList.toggle('open');});
    links.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){links.classList.remove('open');});});
  }

  // Hero rotation
  var slides=document.querySelectorAll('.hero-slide');
  var dots=document.querySelectorAll('.hero-dots button');
  var reduce=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(slides.length){
    var i=0;
    function go(n){
      slides.forEach(function(s,k){s.classList.toggle('active',k===n);});
      dots.forEach(function(d,k){d.classList.toggle('on',k===n);});
      i=n;
    }
    go(0);
    if(!reduce&&slides.length>1){
      var timer=setInterval(function(){go((i+1)%slides.length);},6000);
      dots.forEach(function(d,k){d.addEventListener('click',function(){go(k);clearInterval(timer);timer=setInterval(function(){go((i+1)%slides.length);},6000);});});
    }
  }

  // Reveal on scroll
  var obs=new IntersectionObserver(function(entries){
    entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');obs.unobserve(e.target);}});
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(function(el){obs.observe(el);});
})();
