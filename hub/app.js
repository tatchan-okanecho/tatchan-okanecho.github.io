// shared: icons + tab bar
var I={
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>',
 tool:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M16 15h0"/></svg>',
 book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 19V5"/><path d="M9 7h6"/></svg>',
 read:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5h7a3 3 0 013 3v12a2 2 0 00-2-2H2z"/><path d="M22 5h-7a3 3 0 00-3 3v12a2 2 0 012-2h8z"/></svg>',
 star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
 yen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4l6 8 6-8M12 12v8M8 13h8M8 17h8"/></svg>',
 clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 12l3 3 5-6"/></svg>',
 cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
 heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/><path d="M12 9v5M9.5 11.5h5"/></svg>',
 gift:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="9" width="18" height="12" rx="2"/><path d="M3 13h18M12 9v12"/><path d="M12 9C10 5 6 5 7 8c.5 1 5 1 5 1s4.5 0 5-1c1-3-3-3-5 1"/></svg>',
 coin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="7" rx="7" ry="3"/><path d="M5 7v5c0 1.7 3.1 3 7 3s7-1.3 7-3V7"/><path d="M5 12v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/></svg>',
 menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
 insta:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>'
};
function tabbar(active){
  // 12/20 下のタブ: ホーム・計算・教室・今月・マイ
  var map={home:'home',tool:'tool',book:'learn',read:'learn',learn:'learn',cal:'cal',me:'me'};active=map[active]||active;
  var t=[['index.html','ホーム','home','home'],['tools.html','計算','tool','tool'],['kyoshitsu.html','教室','book','learn'],['kongetsu.html','今月','cal','cal'],['mypage.html','マイ','user','me']];
  var B=location.pathname.indexOf('/hub/')===0?'':'/hub/';
  var h='<div class="tabbar"><nav>'+t.map(function(x){return '<a href="'+B+x[0]+'"'+(x[3]===active?' class="on" aria-current="page"':'')+'>'+I[x[2]]+'<span>'+x[1]+'</span>'+(x[3]==='me'?'<i class="tbm" id="tbm"></i>':'')+'</a>';}).join('')+'</nav></div>';
  document.body.insertAdjacentHTML('beforeend',h);
  document.querySelectorAll('[data-ic]').forEach(function(e){e.innerHTML=I[e.getAttribute('data-ic')]||'';});
  try{M.visit();M.paint();}catch(e){}
}
I.user='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>';
I.lock='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>';
/* ---- 12/20 お金帳マイル（この端末だけに保存。登録なし・お金や商品には交換しない） ---- */
var M=(function(){
  var K='lab-mile',RANK=[[0,'ビギナー','#9aa5b1'],[50,'ブロンズ','#b8733a'],[200,'シルバー','#8e9bb0'],[600,'ゴールド','#d9a400'],[1500,'プラチナ','#22346e']];
  function today(d){d=d||new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
  function load(){var v=null;try{v=JSON.parse(localStorage.getItem(K)||'null')}catch(e){}return v||{m:0,last:'',s:0,best:0,keys:{},log:[]};}
  function save(v){try{localStorage.setItem(K,JSON.stringify(v))}catch(e){}}
  function rank(m){var r=RANK[0],nx=null;for(var i=0;i<RANK.length;i++){if(m>=RANK[i][0]){r=RANK[i];nx=RANK[i+1]||null}}return {name:r[1],col:r[2],min:r[0],next:nx?nx[0]:null,nextName:nx?nx[1]:null};}
  function toast(txt,face){var d=document.createElement('div');d.className='mtoast';d.innerHTML='<img src="'+(location.pathname.indexOf('/hub/')===0?'':'/hub/')+'img/'+(face||'fuku_f3.webp')+'" alt=""><span></span>';d.querySelector('span').textContent=txt;document.body.appendChild(d);setTimeout(function(){d.classList.add('on')},30);setTimeout(function(){d.classList.remove('on');setTimeout(function(){d.remove()},400)},2600);}
  function add(n,why,key){var v=load();if(key){if(v.keys[key])return 0;v.keys[key]=1;}var before=rank(v.m).name;v.m+=n;v.log.unshift([today(),why,n]);v.log=v.log.slice(0,30);save(v);var after=rank(v.m).name;
    toast(after!==before?'ランクアップ！「'+after+'」になりました':'＋'+n+'マイル　'+why,after!==before?'fuku_f3.webp':'fuku_f0.webp');paint();return n;}
  function visit(){var v=load(),t=today();if(v.last===t)return;var y=new Date();y.setDate(y.getDate()-1);v.s=(v.last===today(y))?v.s+1:1;v.best=Math.max(v.best||0,v.s);v.last=t;save(v);
    add(5,'今日の来訪ボーナス','v:'+t);if(v.s>1&&v.s%7===0)add(30,v.s+'日つづけて来たボーナス','s:'+t);}
  function paint(){var v=load(),r=rank(v.m);var b=document.getElementById('tbm');if(b)b.textContent=v.m>999?'999+':v.m;
    var g=document.getElementById('gmmile');if(g)g.textContent=r.name+'・'+v.m+'マイル';
    document.querySelectorAll('[data-mile]').forEach(function(e){var k=e.getAttribute('data-mile');e.textContent=k==='m'?v.m.toLocaleString():k==='rank'?r.name:k==='s'?v.s:k==='best'?(v.best||0):k==='next'?(r.next?(r.next-v.m).toLocaleString():'0'):k==='nextName'?(r.nextName||'最高ランク'):'';});
    document.querySelectorAll('[data-mbar]').forEach(function(e){var p=r.next?Math.min(100,Math.round((v.m-r.min)/(r.next-r.min)*100)):100;e.style.width=p+'%';});}
  return {load:load,save:save,add:add,visit:visit,paint:paint,rank:rank,today:today,RANK:RANK};
})();
/* 計算したら＋10マイル（1ページ1日1回）・最近使った・お気に入り */
(function(){var fn=(location.pathname.split('/').pop()||'index.html');var skip=/^(index|mypage|kongetsu|kyoshitsu|tools|fp3-|tana-|jiten|yomu|about)/;
  function ttl(){var h=document.querySelector('.top h1');return h?h.textContent:document.title.split('｜')[0];}
  function rec(){try{var r=JSON.parse(localStorage.getItem('lab-recent')||'[]').filter(function(x){return x[0]!==fn});r.unshift([fn,ttl()]);localStorage.setItem('lab-recent',JSON.stringify(r.slice(0,8)))}catch(e){}}
  if(!skip.test(fn)){var used=false;document.addEventListener('input',function(e){if(used||!e.target.closest('.field,.card,.h2in'))return;used=true;rec();try{M.add(10,'計算ツールを使った','t:'+fn+':'+M.today())}catch(x){}},true);
    document.addEventListener('DOMContentLoaded',function(){var top=document.querySelector('.top');if(!top)return;var f=[];try{f=JSON.parse(localStorage.getItem('lab-fav')||'[]')}catch(e){}
      var on=f.some(function(x){return x[0]===fn});var b=document.createElement('button');b.type='button';b.className='favb'+(on?' on':'');b.setAttribute('aria-label','お気に入り');b.innerHTML=I.star;
      b.addEventListener('click',function(){var f=[];try{f=JSON.parse(localStorage.getItem('lab-fav')||'[]')}catch(e){}var i=f.findIndex(function(x){return x[0]===fn});if(i>=0){f.splice(i,1);b.classList.remove('on')}else{f.unshift([fn,ttl()]);b.classList.add('on');try{M.add(5,'お気に入りに追加','f:'+fn)}catch(x){}}try{localStorage.setItem('lab-fav',JSON.stringify(f.slice(0,12)))}catch(e){}});top.appendChild(b);});}
})();
function yen(n){return Math.round(n).toLocaleString('ja-JP')+'円';}
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}}
// share result as image (1080x1350). Runs only on pages that have #out
function shareImg(){var o=document.getElementById('out');if(!o)return;var ttl=(document.querySelector('.top h1')||{}).textContent||'たっちゃんのお金帳';
var ks=[].slice.call(o.querySelectorAll('.k')).map(function(e){return e.textContent}),vs=[].slice.call(o.querySelectorAll('.v')).map(function(e){return e.textContent}),rows=[].slice.call(o.querySelectorAll('tr')).map(function(r){return [].slice.call(r.children).map(function(c){return c.textContent})});
var c=document.createElement('canvas');c.width=1080;c.height=1350;var x=c.getContext('2d'),F='"M PLUS Rounded 1c",sans-serif';
x.fillStyle='#fff7ea';x.fillRect(0,0,1080,1350);x.fillStyle='#1C345C';x.fillRect(0,0,1080,190);
x.fillStyle='#F7C544';x.font='900 40px '+F;x.fillText('たっちゃんのお金帳',60,85);x.fillStyle='#fff';x.font='900 58px '+F;x.fillText(ttl,60,160);
x.fillStyle='#1C345C';x.beginPath();x.roundRect?x.roundRect(60,240,960,250,32):x.rect(60,240,960,250);x.fill();
x.fillStyle='#cdd8ea';x.font='700 36px '+F;x.fillText(ks[0]||'',100,310);x.fillStyle='#F7C544';x.font='900 96px '+F;x.fillText(vs[0]||'',100,425);
var y=570;x.font='700 36px '+F;rows.slice(0,7).forEach(function(r){x.fillStyle='#5F6A79';x.fillText(r[0]||'',80,y);x.fillStyle='#1C345C';x.textAlign='right';x.fillText(r[1]||'',1000,y);x.textAlign='left';x.strokeStyle='#EDE4D3';x.beginPath();x.moveTo(80,y+24);x.lineTo(1000,y+24);x.stroke();y+=78;});
x.fillStyle='#F08C1E';x.fillRect(0,1230,1080,120);x.fillStyle='#fff';x.font='900 40px '+F;x.textAlign='center';x.fillText('たっちゃん｜給与明細と会社の制度',540,1285);x.font='700 28px '+F;x.fillText('tatchan-okanecho.github.io/hub/  ※目安です',540,1328);x.textAlign='left';
c.toBlob(function(b){var f=new File([b],'lab-result.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:ttl}).catch(function(){})}else{var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='lab-result.png';a.click();}try{if(window.goatcounter)goatcounter.count({path:'share-'+location.pathname,event:true})}catch(e){}},'image/png');}
(function(){var o=document.getElementById('out');if(!o)return;var btn=document.createElement('button');btn.type='button';btn.className='cta navy';btn.style.cssText='width:100%;border:0;font-size:15px;margin:0 0 14px';btn.textContent='結果を画像で保存・シェア';btn.addEventListener('click',shareImg);o.parentNode.insertBefore(btn,o.nextSibling);})();
try{if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('/hub/sw.js',{scope:'/hub/'});}catch(e){}
/* 計測（11/21）: 自分の端末は #toggle-goatcounter で除外。新しい端末・再訪・計算した を記録 */
(function(){function ev(n){var t=0;(function w(){if(window.goatcounter&&window.goatcounter.count){try{window.goatcounter.count({path:n,title:n,event:true})}catch(e){}}else if(t++<40)setTimeout(w,250)})()}
try{var d=new Date(),day=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(),k='lab-uv',v=JSON.parse(localStorage.getItem(k)||'null');
if(!v){v={f:day,n:1,l:day};ev('uv-new')}else if(v.l!==day){v.n++;v.l=day;ev('uv-return');if(v.n===2)ev('uv-return-first')}
localStorage.setItem(k,JSON.stringify(v));}catch(e){}
var done=false;document.addEventListener('input',function(e){if(done||!e.target.closest('.field,.card'))return;done=true;ev('calc-'+(location.pathname.split('/').pop()||'index').replace('.html',''))},true);
var r=(new URLSearchParams(location.search)).get('ref');if(r)try{if(!sessionStorage.getItem('lab-ref')){sessionStorage.setItem('lab-ref',r)}}catch(e){}
window.labEv=ev;})();

/* 12/15 スマホの引き出しメニュー（PCでは同じHTMLがページ下のサイトマップになる） */
function labMenu(o){var b=document.body;if(o){b.classList.add('gmopen');try{if(window.labEv)labEv('menu-open')}catch(e){}}else b.classList.remove('gmopen');}
document.addEventListener('keydown',function(e){if(e.key==='Escape')labMenu(0)});
(function(){var n=document.querySelector('.gnav .on');if(n&&n.parentNode.scrollTo){var p=n.parentNode;p.scrollLeft=Math.max(0,n.offsetLeft-p.clientWidth/2+n.offsetWidth/2)}})();
/* 12/15 1列スライド（.hsl）: PCでは左右の矢印ボタンで送る。スマホは指でスワイプ */
function labSl(l){var w=l.parentNode.querySelector('.slw[data-for="'+l.id+'"]');if(!w)return;var a=w.querySelectorAll('button');a[0].disabled=l.scrollLeft<4;a[1].disabled=l.scrollLeft+l.clientWidth>=l.scrollWidth-4;}
document.querySelectorAll('.hsl').forEach(function(l,i){if(!l.id)l.id='hsl'+i;var w=document.createElement('div');w.className='slw';w.setAttribute('data-for',l.id);
w.innerHTML='<button type="button" aria-label="前へ">‹</button><button type="button" aria-label="次へ">›</button>';l.parentNode.insertBefore(w,l);
var b=w.querySelectorAll('button');b[0].onclick=function(){l.scrollBy({left:-l.clientWidth*0.9,behavior:'smooth'})};b[1].onclick=function(){l.scrollBy({left:l.clientWidth*0.9,behavior:'smooth'})};
l.addEventListener('scroll',function(){labSl(l)},{passive:true});labSl(l);});

/* 12/24 アプリ化（ホーム画面に追加）: 追加の案内カード＋ホームから開いたら1回だけ+20マイル */
(function(){var sa=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
function ev(n){try{if(window.goatcounter&&goatcounter.count)goatcounter.count({path:n,title:n,event:true})}catch(e){}}
if(sa){setTimeout(function(){try{M.add(20,'ホーム画面から開いたボーナス','pwa');}catch(e){}ev('pwa-open')},1200);return;}
var dp=null;window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;var b=document.getElementById('pwab');if(b)b.hidden=false});
window.addEventListener('appinstalled',function(){ev('pwa-installed')});
function card(){var ios=/iPhone|iPad|iPod/.test(navigator.userAgent);var d=document.createElement('div');d.className='card pwa';var N=function(t){return '<span class="nw">'+t+'</span>'};
d.innerHTML='<img src="img/t_point.png" alt="" width="52" height="52"><span><small>アプリのように使う</small><b>'+N('ホーム画面に追加すると、')+'<br>'+N('次から1タップで開けます')+'</b>'+
(ios?'<em>'+N('Safariの共有ボタン（□↑）')+'→'+N('「ホーム画面に追加」')+'</em>':'<em>'+N('ブラウザのメニュー（︙）')+'→'+N('「ホーム画面に追加」')+'</em>')+
'<em>'+N('追加したアイコンから開くと')+N('＋20マイル')+'</em>'+(ios?'':'<button type="button" id="pwab" hidden>ホーム画面に追加する ›</button>')+'</span>';return d}
function put(){var p=location.pathname,t=null;if(/mypage\.html$/.test(p))t=document.getElementById('mine');else if(/\/hub\/(index\.html)?$/.test(p))t=document.querySelector('.hmile');if(!t||document.querySelector('.card.pwa'))return;
var c=card();if(t.id==='mine')t.parentNode.insertBefore(c,t);else t.parentNode.insertBefore(c,t.nextSibling);
var b=document.getElementById('pwab');if(b&&dp)b.hidden=false;if(b)b.onclick=function(){ev('pwa-click');if(dp){dp.prompt();dp.userChoice.then(function(){dp=null})}};}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',put);else put();})();

/* 12/25 表を見やすく: 2列目（最初の数字の列）に横棒、横に長い表はスクロール枠に入れる */
(function(){function num(s){var m=String(s).replace(/,/g,'').match(/-?\d+(\.\d+)?/);if(!m)return NaN;var v=parseFloat(m[0]);if(/万/.test(s))v*=1e4;return v}
function run(){document.querySelectorAll('.card table:not(.plain)').forEach(function(t){if(t.dataset.fx)return;t.dataset.fx=1;
 if(t.offsetWidth>t.parentElement.clientWidth+4&&!t.parentElement.classList.contains('tblwrap')){var w=document.createElement('div');w.className='tblwrap';t.parentNode.insertBefore(w,t);w.appendChild(t)}
 var rows=[].slice.call(t.rows).filter(function(r){return r.cells.length>1&&r.cells[0].tagName==='TD'&&!/合計|手取り|^計$|総額/.test(r.cells[0].textContent.trim())});if(rows.length<3)return;
 var vals=rows.map(function(r){return num(r.cells[1].textContent)});if(vals.some(isNaN))return;var mx=Math.max.apply(null,vals);if(!(mx>0))return;
 rows.forEach(function(r,i){var c=r.cells[1];c.classList.add('barc');var b=document.createElement('i');b.className='bar';b.style.width=Math.max(6,Math.round(vals[i]/mx*100))+'%';c.appendChild(b)});});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();setTimeout(run,800);})();
/* 12/26 上のメニュー：スマホはタップでサブメニュー、PCはカーソル（CSS） */
(function(){var pc=function(){return window.matchMedia('(min-width:960px)').matches};
var bg=document.createElement('div');bg.className='gsubbg';document.body.appendChild(bg);
function close(){document.querySelectorAll('.gni.open').forEach(function(g){g.classList.remove('open');g.firstElementChild.setAttribute('aria-expanded','false')});document.body.classList.remove('gsopen')}
bg.addEventListener('click',close);document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
document.querySelectorAll('.gni>a[data-sub]').forEach(function(a){a.addEventListener('click',function(e){if(pc())return;e.preventDefault();var g=a.parentNode,o=g.classList.contains('open');close();if(o)return;
var r=a.closest('.gnav').getBoundingClientRect();g.querySelector('.gsub').style.top=Math.max(0,r.bottom)+'px';g.classList.add('open');a.setAttribute('aria-expanded','true');document.body.classList.add('gsopen');try{if(window.labEv)labEv('gsub-'+a.dataset.sub)}catch(x){}})});
window.addEventListener('scroll',function(){if(!pc())close()},{passive:true});
/* 12/27 PC：カーソルを乗せると開き、離れても0.5秒は残す。クリックすると開いたまま固定（外をクリック・Escで閉じる） */
document.querySelectorAll('.gni').forEach(function(g){var t=null,a=g.querySelector('a[data-sub]');if(!a)return;
g.addEventListener('mouseenter',function(){if(!pc())return;clearTimeout(t);document.querySelectorAll('.gni.hov').forEach(function(x){if(x!==g)x.classList.remove('hov')});g.classList.add('hov')});
g.addEventListener('mouseleave',function(){if(!pc())return;clearTimeout(t);t=setTimeout(function(){g.classList.remove('hov')},500)});
a.addEventListener('click',function(e){if(!pc())return;e.preventDefault();var o=g.classList.contains('open');close();if(o)return;g.classList.add('open');a.setAttribute('aria-expanded','true');try{if(window.labEv)labEv('gsub-'+a.dataset.sub)}catch(x){}})});
document.addEventListener('click',function(e){if(pc()&&!e.target.closest('.gni'))close()});

document.querySelectorAll('.gnav>div').forEach(function(d){d.addEventListener('scroll',close,{passive:true})});})();
