/* 지원공인중개사사무소 | NAVIG */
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
      f.title='영상';f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;
      box.innerHTML='';box.appendChild(f);
    });
  });


  // v1.4 숫자 카운트업 (젠스타메이트 TRACK RECORDS 참고)
  var cnts=document.querySelectorAll('.cnt');
  if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;cio.unobserve(e.target);
      var el=e.target,to=+el.dataset.to,from=to>1000?to-19:0,t0=null;
      function step(ts){if(!t0)t0=ts;var k=Math.min(1,(ts-t0)/1100);k=1-Math.pow(1-k,3);el.textContent=Math.round(from+(to-from)*k);if(k<1)requestAnimationFrame(step)}
      requestAnimationFrame(step)})},{threshold:.6});
    cnts.forEach(function(c){cio.observe(c)});
  }

  // v1.4 조건 고르기 (집토스 '문의 남기기' 참고)
  var pk=document.querySelector('.picker');
  if(pk){var out=pk.querySelector('.pk-out'),sel={};
    function render(){var order=['area','type','deal','when'],parts=[];
      if(sel.area)parts.push(sel.area);if(sel.type)parts.push(sel.type);if(sel.deal)parts.push(sel.deal);
      if(sel.when)parts.push('입주 '+sel.when);var txt=parts.join(' · ');
      out.textContent=txt?'"'+txt+' 조건으로 상담 원해요"':'위에서 조건을 골라 주세요.';out.classList.toggle('empty',!txt)}
    pk.querySelectorAll('.pk-group').forEach(function(g){g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
      var on=b.classList.contains('on');g.querySelectorAll('button').forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false')});
      if(!on){b.classList.add('on');b.setAttribute('aria-pressed','true');sel[g.dataset.key]=b.textContent}else{delete sel[g.dataset.key]}render()})});
    render()}

  // v1.4 중개보수 계산기 (경기도 주택 상한요율, 공인중개사법 시행규칙 별표1)
  var calc=document.querySelector('.calc');
  if(calc){var deal='sale';
    var SALE=[[5000,.006,25],[20000,.005,80],[90000,.004,0],[120000,.005,0],[150000,.006,0],[Infinity,.007,0]];
    var LEASE=[[5000,.005,20],[10000,.004,30],[60000,.003,0],[120000,.004,0],[150000,.005,0],[Infinity,.006,0]];
    function num(id){var v=(document.getElementById(id).value||'').replace(/[^0-9.]/g,'');return v?parseFloat(v):0}
    function man(v){if(v>=10000){var e=Math.floor(v/10000),r=Math.round(v%10000);return e+'억'+(r?' '+r.toLocaleString()+'만':'')+' 원'}return Math.round(v).toLocaleString()+'만 원'}
    function run(){var amt,how='';
      if(deal==='rent'){var d=num('c-dep'),m=num('c-mon');amt=d+m*100;how='보증금 '+man(d)+' + 월세 '+man(m)+' × 100';
        if(amt<5000){amt=d+m*70;how='보증금 '+man(d)+' + 월세 '+man(m)+' × 70 (5천만 원 미만)'}}
      else{amt=num('c-amt')}
      var fee=document.getElementById('c-fee'),det=document.getElementById('c-detail');
      if(!amt){fee.textContent='0';det.textContent='금액을 입력해 주세요.';return}
      var tb=deal==='sale'?SALE:LEASE,row=tb.find(function(r){return amt<r[0]});
      var won=amt*10000*row[1],cap=row[2]*10000,capped=cap&&won>cap;if(capped)won=cap;won=Math.floor(won);
      fee.textContent=won.toLocaleString();
      det.textContent='거래금액 '+man(amt)+(how?' ('+how+')':'')+' · 상한요율 '+(row[1]*100).toFixed(1)+'%'+(row[2]?' · 한도 '+row[2]+'만 원'+(capped?' 적용':''):'')}
    calc.querySelectorAll('.calc-tabs button').forEach(function(b){b.addEventListener('click',function(){deal=b.dataset.deal;
      calc.querySelectorAll('.calc-tabs button').forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-selected',on)});
      calc.querySelector('[data-for=amt]').hidden=deal==='rent';calc.querySelector('[data-for=dep]').hidden=deal!=='rent';calc.querySelector('[data-for=mon]').hidden=deal!=='rent';
      calc.querySelector('[data-for=amt] .calc-l').textContent=deal==='jeonse'?'전세 보증금':'거래금액';run()})});
    calc.querySelectorAll('input').forEach(function(i){i.addEventListener('input',function(){var raw=i.value.replace(/[^0-9]/g,'');i.value=raw?(+raw).toLocaleString():'';run()})});
  }

  // v1.4 안심 계약 점검표 (집토스 보증금 안전진단 참고)
  var ck=document.querySelectorAll('.checks-box input');
  if(ck.length){var upd=function(){var n=[].filter.call(ck,function(c){return c.checked}).length;
    document.getElementById('ck-n').textContent=n;document.getElementById('ck-bar').style.width=(n/ck.length*100)+'%';document.getElementById('ck-done').hidden=n!==ck.length};
    ck.forEach(function(c){c.addEventListener('change',upd)})}

  // v1.4 빠른 메뉴 + 현재 메뉴 표시 (알스퀘어 상담 신청·위로 버튼 참고)
  var quick=document.querySelector('.quick');
  var links=[].slice.call(document.querySelectorAll('.menu a[href^="#"]'));
  var secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))});
  window.addEventListener('scroll',function(){var y=window.scrollY;if(quick)quick.classList.toggle('show',y>500);
    var cur=-1;secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<140)cur=i});
    links.forEach(function(a,i){a.classList.toggle('on',i===cur)})},{passive:true});

  var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
})();
