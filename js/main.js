(function(){
  var modal=document.querySelector('.modal'),mv=modal&&modal.querySelector('video');
  function load(v){if(v&&!v.src&&v.dataset.src){v.src=v.dataset.src}}
  var reels=[].slice.call(document.querySelectorAll('.reel[data-src]'));
  var fine=window.matchMedia('(hover:hover)').matches;
  reels.forEach(function(r){
    var v=r.querySelector('video');
    function open(){
      if(!modal)return; mv.src=r.dataset.src; mv.muted=false; modal.classList.add('open'); mv.play().catch(function(){mv.muted=true;mv.play()});
      document.body.style.overflow='hidden';
    }
    r.addEventListener('click',open);
    r.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});
    if(fine&&v){
      r.addEventListener('mouseenter',function(){load(v);v.play().catch(function(){})});
      r.addEventListener('mouseleave',function(){v.pause()});
    }
  });
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    [].forEach.call(document.querySelectorAll('.rv'),function(el){io.observe(el)});
  }else{[].forEach.call(document.querySelectorAll('.rv'),function(el){el.classList.add('in')})}
  [].forEach.call(document.querySelectorAll('[data-carousel]'),function(c){
    var s=c.querySelector('.slides'),dots=[].slice.call(c.querySelectorAll('.dots i'));
    function go(n){n=Math.max(0,Math.min(dots.length-1,n));s.scrollTo({left:n*s.clientWidth,behavior:'smooth'})}
    function cur(){return Math.round(s.scrollLeft/s.clientWidth)}
    [].forEach.call(c.querySelectorAll('.cnav .arrow'),function(b){b.addEventListener('click',function(){var n=cur()+(+b.dataset.dir);if(n<0)n=dots.length-1;if(n>=dots.length)n=0;go(n)})});
    dots.forEach(function(d,i){d.addEventListener('click',function(){go(i)})});
    s.addEventListener('scroll',function(){var n=cur();dots.forEach(function(d,i){d.classList.toggle('on',i===n)})},{passive:true});
    s.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();go(cur()+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(cur()-1)}});
  });
  function close(){if(!modal)return;modal.classList.remove('open');mv.pause();mv.removeAttribute('src');mv.load();document.body.style.overflow=''}
  if(modal){modal.addEventListener('click',function(e){if(e.target===modal||e.target.classList.contains('x'))close()});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')close()})}
})();
