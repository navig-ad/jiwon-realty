/* 지원공인중개사사무소 · 새집지원 | NAVIG */
(function(){
  var nav=document.querySelector('.nav');
  var onScroll=function(){nav.classList.toggle('scrolled',window.scrollY>8)};
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  // 모바일 메뉴
  var btn=document.querySelector('.menu-btn'),menu=document.querySelector('.menu');
  if(btn){
    btn.addEventListener('click',function(){
      var open=menu.classList.toggle('open');
      btn.setAttribute('aria-expanded',open);btn.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기');
    });
    menu.addEventListener('click',function(e){if(e.target.tagName==='A'){menu.classList.remove('open');btn.setAttribute('aria-expanded','false')}});
  }

  // 스크롤 등장
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(el,i){el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)});
  }else{els.forEach(function(el){el.classList.add('in')})}

  // 유튜브: 누를 때만 불러오기
  document.querySelectorAll('.yt').forEach(function(box){
    var b=box.querySelector('.yt-btn');
    b.addEventListener('click',function(){
      var f=document.createElement('iframe');
      f.src='https://www.youtube-nocookie.com/embed/'+box.dataset.id+'?autoplay=1&rel=0';
      f.title='새집지원 영상 투어';f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;
      box.innerHTML='';box.appendChild(f);
    });
  });

  var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
})();
