/* 지원공인중개사사무소 | NAVIG | v1.5 */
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
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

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
      if(!amt){fee.textContent='0';det.textContent='금액을 넣으면 바로 계산됩니다.';callBtn.hidden=true;return}
      var row=(deal==='sale'?SALE:LEASE).find(function(r){return amt<r[0]});
      var won=amt*10000*row[1],cap=row[2]*10000,capped=cap&&won>cap;if(capped)won=cap;
      fee.textContent=Math.floor(won).toLocaleString();
      det.textContent='거래금액 '+man(amt)+(how?' ('+how+')':'')+', 상한요율 '+(row[1]*100).toFixed(1)+'%'+(row[2]?', 한도 '+row[2]+'만 원'+(capped?' 적용':''):'');
      callBtn.hidden=false}
    $$('.calc-tabs button',calc).forEach(function(b){b.addEventListener('click',function(){deal=b.dataset.deal;
      $$('.calc-tabs button',calc).forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-selected',on)});
      $('[data-for=amt]',calc).hidden=deal==='rent';$('[data-for=dep]',calc).hidden=deal!=='rent';$('[data-for=mon]',calc).hidden=deal!=='rent';
      $('[data-for=amt] .calc-l',calc).textContent=deal==='jeonse'?'전세 보증금':'거래금액';run()})});
    $$('input',calc).forEach(function(i){i.addEventListener('input',function(){var raw=i.value.replace(/[^0-9]/g,'');i.value=raw?(+raw).toLocaleString():'';run()})});
  }

  // 계약 점검표
  var ck=$$('.checks input');
  if(ck.length){ck.forEach(function(c){c.addEventListener('change',function(){var n=ck.filter(function(x){return x.checked}).length;
    $('#ck-n').textContent=n;$('#ck-bar').style.width=(n/ck.length*100)+'%';$('#ck-done').hidden=n!==ck.length})})}

  var y=$('#yr');if(y)y.textContent=new Date().getFullYear();
})();
