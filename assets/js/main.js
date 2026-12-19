/* 지원공인중개사사무소 | NAVIG | v2.1 */
document.documentElement.classList.add('js');
(function(){
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var TEL='031-417-2121';

  // 상단 메뉴
  var nav=$('.nav'),btn=$('.menu-btn'),menu=$('.menu');
  btn.addEventListener('click',function(){var o=menu.classList.toggle('open');btn.setAttribute('aria-expanded',o);btn.setAttribute('aria-label',o?'메뉴 닫기':'메뉴 열기')});
  menu.addEventListener('click',function(e){if(e.target.tagName==='A'){menu.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','메뉴 열기')}});

  // 스크롤: 메뉴 선, 현재 메뉴, PC 전화 버튼
  var links=$$('.menu a'),secs=links.map(function(a){return $(a.getAttribute('href'))});
  var hero=$('.hero'),fc=$('.float-call'),closeSec=$('.close');
  function onScroll(){
    var y=window.scrollY;nav.classList.toggle('scrolled',y>8);
    var cur=-1;secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<160)cur=i});
    links.forEach(function(a,i){a.classList.toggle('on',i===cur)});
    var past=hero.getBoundingClientRect().bottom<0,atClose=closeSec.getBoundingClientRect().top<window.innerHeight*.8;
    fc.classList.toggle('show',past&&!atClose);
  }
  var sTick=false;window.addEventListener('scroll',function(){if(!sTick){sTick=true;requestAnimationFrame(function(){sTick=false;onScroll()})}},{passive:true});onScroll();

  // 지원이: 누르면 한마디, 전화 버튼에 손을 올리면 깡충
  var jw=$('.jiwoni'),bubble=$('.bubble');
  var lines=['안녕하세요, 지원이예요!','매물은 전화로 안내해 드려요. '+TEL,'중개보수가 궁금하면 아래 계산기를 써 보세요.','상록수역 2번 출구에서 3분이면 와요.'],li=0,bt;
  function say(t){bubble.textContent=t;bubble.classList.add('show');jw.classList.add('hop');clearTimeout(bt);bt=setTimeout(function(){bubble.classList.remove('show');jw.classList.remove('hop')},2600)}
  jw.addEventListener('click',function(){say(lines[li%lines.length]);li++});
  $$('.hero [data-call]').forEach(function(a){a.addEventListener('mouseenter',function(){jw.classList.add('hop')});a.addEventListener('mouseleave',function(){jw.classList.remove('hop')})});

  // PC(마우스)에서는 전화 대신 번호 안내 창
  var dlg=$('#call-dlg'),fine=window.matchMedia('(hover:hover) and (pointer:fine)');
  $$('[data-call]').forEach(function(a){a.addEventListener('click',function(e){
    if(!fine.matches||!dlg||!dlg.showModal)return;
    e.preventDefault();$('#cd-msg').textContent='';dlg.showModal();$('#cd-copy').focus();
  })});
  if(dlg){
    $('#cd-close').addEventListener('click',function(){dlg.close()});
    dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
    $('#cd-copy').addEventListener('click',function(){
      var done=function(){$('#cd-msg').textContent='번호를 복사했습니다.'};
      if(navigator.clipboard)navigator.clipboard.writeText(TEL).then(done,function(){$('#cd-msg').textContent=TEL});else $('#cd-msg').textContent=TEL;
    });
  }


  // 문자 보내기: 휴대폰으로, 고른 조건을 본문에 담음 (아이폰은 &body=, 안드로이드는 ?body=)
  var MOB='01071443363',ios=/iP(hone|ad|od)/.test(navigator.userAgent);
  function smsHref(body){return 'sms:'+MOB+(body?(ios?'&':'?')+'body='+encodeURIComponent(body):'')}
  $$('.sms-link').forEach(function(a){a.addEventListener('click',function(e){
    if(fine.matches&&dlg&&dlg.showModal){e.preventDefault();$('#cd-msg').textContent='문자는 휴대폰 010-7144-3363으로 보내 주세요.';dlg.showModal();return}
    var t=$('.pk-out')&&!$('.pk-out').classList.contains('empty')?$('.pk-out').textContent.replace(/"/g,''):'';
    var END='궁금한 매물이 있으면 전화주세요.';a.href=smsHref('[홈페이지 문의] '+(t?t.replace(/ 조건으로 상담 원해요$/,' 조건')+'\n':'')+END)})});

  // 조건 고르기
  var pk=$('.picker');
  if(pk){var out=$('.pk-out',pk),cta=$('.pk-cta',pk),sel={};
    function render(){var p=[];['area','type','deal'].forEach(function(k){if(sel[k])p.push(sel[k])});if(sel.when)p.push('입주 '+sel.when);
      var t=p.join(', ');out.textContent=t?'"'+t+' 조건으로 상담 원해요"':'고른 조건이 여기에 모입니다.';out.classList.toggle('empty',!t);
      out.classList.remove('pop');void out.offsetWidth;if(t)out.classList.add('pop');cta.textContent=t?'이 조건으로 전화하기':'전화로 상담하기'}
    $$('.pk-group',pk).forEach(function(g){$$('button',g).forEach(function(b){b.setAttribute('aria-pressed','false')});
      g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var on=b.classList.contains('on');
        $$('button',g).forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false')});
        if(!on){b.classList.add('on');b.setAttribute('aria-pressed','true');sel[g.dataset.key]=b.textContent}else delete sel[g.dataset.key];render()})});
  }

  // 중개보수 계산기 (경기도 주택 상한요율, 공인중개사법 시행규칙 별표1). 요율이 바뀌면 이 두 표만 고친다.
  var calc=$('.calc');
  if(calc){var deal='sale',callBtn=$('.calc-call',calc);
    var SALE=[[5000,.006,25],[20000,.005,80],[90000,.004,0],[120000,.005,0],[150000,.006,0],[Infinity,.007,0]];
    var LEASE=[[5000,.005,20],[10000,.004,30],[60000,.003,0],[120000,.004,0],[150000,.005,0],[Infinity,.006,0]];
    function num(id){var v=($('#'+id).value||'').replace(/[^0-9]/g,'');return v?+v:0}
    function man(v){if(v>=10000){var e=Math.floor(v/10000),r=Math.round(v%10000);return e+'억'+(r?' '+r.toLocaleString()+'만':'')+' 원'}return Math.round(v).toLocaleString()+'만 원'}
    function run(){var amt,how='';
      if(deal==='rent'){var d=num('c-dep'),m=num('c-mon');amt=d+m*100;how='보증금 + 월세 × 100';if(amt<5000){amt=d+m*70;how='보증금 + 월세 × 70'}if(!m&&!d)amt=0}
      else amt=num('c-amt');
      var fee=$('#c-fee'),det=$('#c-detail');
      fee.parentNode.classList.toggle('zero',!amt);
      if(!amt){fee.textContent='0';det.textContent='금액을 넣으면 바로 계산됩니다.';callBtn.hidden=true;return}
      var row=(deal==='sale'?SALE:LEASE).find(function(r){return amt<r[0]});
      var won=amt*10000*row[1],cap=row[2]*10000,capped=cap&&won>cap;if(capped)won=cap;
      fee.textContent=Math.floor(won).toLocaleString();
      det.textContent='거래금액 '+man(amt)+(how?' ('+how+')':'')+', 상한요율 '+(row[1]*100).toFixed(1)+'%'+(row[2]?', 한도 '+row[2]+'만 원'+(capped?' 적용':''):'');
      callBtn.hidden=false}
    $$('.calc-tabs button',calc).forEach(function(b){b.addEventListener('click',function(){deal=b.dataset.deal;
      $$('.calc-tabs button',calc).forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-selected',on)});
      $('[data-for=amt]',calc).hidden=deal==='rent';$('[data-for=dep]',calc).hidden=deal!=='rent';$('[data-for=mon]',calc).hidden=deal!=='rent';
      $('.calc-quick',calc).hidden=deal==='rent';
      $('[data-for=amt] .calc-l',calc).textContent=deal==='jeonse'?'전세 보증금':'거래금액';run()})});
    $$('.calc-quick button',calc).forEach(function(b){b.addEventListener('click',function(){var i=$('#c-amt');i.value=(+b.dataset.v).toLocaleString();run()})});
    $$('input',calc).forEach(function(i){i.addEventListener('input',function(){var raw=i.value.replace(/[^0-9]/g,'');i.value=raw?(+raw).toLocaleString():'';run()})});
  }

  // 계약 점검표
  var ck=$$('.checks input');
  if(ck.length){ck.forEach(function(c){c.addEventListener('change',function(){var n=ck.filter(function(x){return x.checked}).length;
    $('#ck-n').textContent=n;$('#ck-bar').style.width=(n/ck.length*100)+'%';$('#ck-done').hidden=n!==ck.length})})}


  // 몇 년째: 2007년 개업 기준, 해가 바뀌면 자동으로 늘어남
  var years=new Date().getFullYear()-2007+1;
  $$('[data-years]').forEach(function(e){e.textContent=years;if(e.hasAttribute('data-count'))e.setAttribute('data-count',years)});

  // 자랑거리: 화면에 들어오면 그림이 움직이고 숫자가 올라감
  var proud=$('.proud'),reduce=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  function count(el){var to=+el.getAttribute('data-count'),t0=null,d=1100;if(reduce){el.textContent=to;return}
    function f(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/d),e=1-Math.pow(1-k,3);el.textContent=Math.round(to*e);if(k<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
  if(proud){if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){proud.classList.add('play');$$('[data-count]',proud).forEach(count);io.disconnect()}})},{threshold:.3});io.observe(proud)}else proud.classList.add('play')}


  // 글자 움직임: 제목은 단어별, 사무소 이름과 마무리 번호는 글자별
  function split(el,byChar){var i=0;el.setAttribute('aria-label',el.textContent.replace(/\s+/g,' ').trim());
    (function walk(n){[].slice.call(n.childNodes).forEach(function(c){
      if(c.nodeType===3){var parts=byChar?c.textContent.split(''):c.textContent.split(/(\s+)/),fr=document.createDocumentFragment();
        parts.forEach(function(p){if(!p)return;if(/^\s+$/.test(p)){fr.appendChild(document.createTextNode(p));return}
          var w=document.createElement('span'),wi=document.createElement('span');w.className='w';w.setAttribute('aria-hidden','true');wi.className='wi';wi.style.setProperty('--i',i++);wi.textContent=p;w.appendChild(wi);fr.appendChild(w)});
        n.replaceChild(fr,c)}else if(c.nodeType===1&&!c.matches('svg'))walk(c)})})(el);
    if(byChar)el.classList.add('ch')}
  if(!reduce){
    var h1=$('.hero-text h1');if(h1){split(h1,true);requestAnimationFrame(function(){requestAnimationFrame(function(){h1.classList.add('in')})})}
    var heads=$$('main h2'),num=$('.close-num');heads.forEach(function(h){split(h,false)});if(num)split(num,true);
    var targets=heads.concat(num?[num]:[]);
    if('IntersectionObserver' in window){var tio=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');tio.unobserve(en.target)}})},{threshold:.35,rootMargin:'0px 0px -8% 0px'});targets.forEach(function(t){tio.observe(t)})}
    else targets.forEach(function(t){t.classList.add('in')});
  } else $$('main h2').forEach(function(h){h.classList.add('in')});

  // 모바일: 입력 중에는 하단 전화 바를 내려서 키보드와 겹치지 않게
  document.addEventListener('focusin',function(e){if(e.target.matches('input[type=text]'))document.body.classList.add('typing')});
  document.addEventListener('focusout',function(){document.body.classList.remove('typing')});

  var y=$('#yr');if(y)y.textContent=new Date().getFullYear();
})();

/* v2.5 인터랙션: PC(마우스)에서만 불러옴. 휴대폰은 추가 데이터 0 */
(function(){
  var fine=window.matchMedia('(hover:hover) and (pointer:fine)').matches,
      still=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  // 카드 빛 따라오기
  var cards=[].slice.call(document.querySelectorAll('.pr,.card-biz,.calc,.picker'));
  cards.forEach(function(c){c.classList.add('spot');
    var pend=null;c.addEventListener('pointermove',function(e){if(!pend)requestAnimationFrame(function(){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(pend.x-r.left)+'px');c.style.setProperty('--my',(pend.y-r.top)+'px');pend=null});pend={x:e.clientX,y:e.clientY}})});
  if(!fine||still)return;
  function load(src,cb){var s=document.createElement('script');s.src=src;s.async=true;s.onload=cb;document.head.appendChild(s)}
  var idle=window.requestIdleCallback||function(f){setTimeout(f,300)};
  idle(function(){
    // vanilla-tilt: 카드 입체감 (micku7zu/vanilla-tilt.js, MIT)
    load('assets/js/vanilla-tilt.min.js?v=1.8.1',function(){
      if(!window.VanillaTilt)return;
      VanillaTilt.init(document.querySelectorAll('.pr'),{max:7,speed:600,perspective:900,scale:1.02,glare:true,'max-glare':.18});
      VanillaTilt.init(document.querySelectorAll('.card-biz'),{max:4,speed:800,perspective:1200,glare:true,'max-glare':.12});
    });
  });
})();

(function(){var p=document.querySelector('.proud');if(!p||!('IntersectionObserver' in window))return;
  new IntersectionObserver(function(es){es.forEach(function(en){p.classList.toggle('off',!en.isIntersecting)})},{rootMargin:'100px'}).observe(p)})();

/* v2.8 블로그 정보 글: posts.json(매일 자동 갱신)으로 목록 새로 그림. 실패하면 HTML에 박힌 목록 그대로 */
(function(){
  var ul=document.getElementById('blog-list'); if(!ul||!window.fetch) return;
  var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
  var load=function(){
    fetch('assets/blog/posts.json?d='+new Date().toISOString().slice(0,10)).then(function(r){return r.ok?r.json():null;}).then(function(j){
      if(!j||!j.posts||!j.posts.length) return;
      ul.innerHTML=j.posts.map(function(p){
        var img=p.thumb?'<img src="'+esc(p.thumb)+'" alt="" loading="lazy" width="400" height="400">':'<img class="ph" src="assets/brand/jiwoni-key.webp" alt="" loading="lazy">';
        return '<li><a class="bp" href="'+esc(p.url)+'" target="_blank" rel="noopener"><span class="bp-img">'+img+'</span><span class="bp-txt"><span class="bp-meta">'+esc(p.category)+' · '+esc(p.date)+'</span><b>'+esc(p.title)+'</b><span class="bp-sum">'+esc(p.summary)+'</span></span></a></li>';
      }).join('');
    }).catch(function(){});
  };
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();load();}},{rootMargin:'400px'});io.observe(ul);}else load();
})();
