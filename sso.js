(function(){
var URL_='https://script.google.com/macros/s/AKfycbxTmhBpzOHjGC7bXIxNjGKS1q6UkAlHIs-ydkaIcwOdMMsWzEYRHHSeHi6TXwR6KLi4/exec', ON=["contents", "find", "hiddenpics", "searchview", "share", "snboard"], SITE=document.currentScript.getAttribute('data-site')||'';
if(/^(127\.|localhost$)/.test(location.hostname)&&!/^http:\/\/127\./.test(URL_)) return;
var T='sn-t', G='sn-g', N='sn-n', C='sn-c', KEY={snboard:'snb-keys',hiddenpics:'hp-keys',contents:'contents-k',searchview:'nsv',share:'share-g'}, NAMES={};
if(ON.indexOf('snboard')>=0) NAMES['snb-keys-admin']=1;
Object.keys(KEY).forEach(function(k){ if(ON.indexOf(k)<0) delete KEY[k]; else NAMES[KEY[k]]=1; });
var P=Storage.prototype, g0=P.getItem, s0=P.setItem, r0=P.removeItem, L, S; try{ L=window.localStorage; S=window.sessionStorage; }catch(e){ return; }
function lg(n){ return g0.call(L,n); } function sg(n){ return g0.call(S,n); }
function ls(n,v){ try{ s0.call(L,n,v); }catch(e){} } function ss(n,v){ try{ s0.call(S,n,v); }catch(e){} }
Object.keys(NAMES).forEach(function(n){ r0.call(L,n); });
P.getItem=function(n){ return g0.call(this===L&&NAMES[n]?S:this,n); };
P.setItem=function(n,v){ return s0.call(this===L&&NAMES[n]?S:this,n,v); };
P.removeItem=function(n){ return r0.call(this===L&&NAMES[n]?S:this,n); };
function token(){ return lg(T)||sg(T); }
function setT(t,keep){ if(keep){ ls(T,t); r0.call(S,T); }else{ ss(T,t); r0.call(L,T); } }
function grant(){ try{ return JSON.parse(sg(G)||'null'); }catch(e){ return null; } }
function clear(){ Object.keys(NAMES).concat(G).forEach(function(n){ r0.call(S,n); }); }
function memo(i,t){ var d=document, x=d.getElementById('sn-mm'), k='sn-md-'+i; if(x) x.parentNode.removeChild(x); x=d.createElement('div'); x.id='sn-mm';
  x.innerHTML='<style>#sn-mm{all:initial;position:fixed;inset:0;z-index:2147483000;background:rgba(10,21,16,.45);display:flex;align-items:flex-end;justify-content:center;font:16px/1.5 system-ui,"Malgun Gothic",sans-serif;color:#17211c}#sn-mm *{box-sizing:border-box;font-family:inherit}#sn-mm .w{background:#fff;width:min(560px,100%);max-height:82%;overflow:auto;border-radius:14px 14px 0 0;padding:16px 16px 20px}@media(min-width:700px){#sn-mm{align-items:center}#sn-mm .w{border-radius:14px}}#sn-mm .h{display:flex;gap:12px;align-items:flex-start;justify-content:space-between;margin:0 0 10px;font-weight:700}#sn-mm button{font-size:15px;font-weight:600;border:1px solid #c9d1cc;background:#fff;color:#17211c;border-radius:8px;padding:6px 12px;cursor:pointer;flex:none}#sn-mm .go{background:#00704f;border-color:#00704f;color:#fff;padding:9px 20px}#sn-mm .o{border:1px solid #dae1dd;border-radius:8px;padding:8px 10px;margin:0 0 8px;font-size:15px}#sn-mm .o p{margin:0;white-space:pre-wrap;overflow-wrap:anywhere}#sn-mm .o div{display:flex;justify-content:space-between;align-items:center;color:#56635c;font-size:13px;margin-top:4px}#sn-mm .o button{border:0;padding:2px 4px;font-size:13px;color:#a3380f}#sn-mm textarea{width:100%;min-height:110px;font-size:16px;line-height:1.5;border:1px solid #c9d1cc;border-radius:8px;padding:10px;color:#17211c;background:#fff;resize:vertical}#sn-mm .m{margin:6px 0 10px;min-height:22px;font-size:14px;color:#56635c}</style><div class="w" role="dialog" aria-modal="true" aria-label="의견"><p class="h"><span></span><button type="button" class="x">닫기</button></p><div class="l"></div><textarea maxlength="1500" aria-label="의견" placeholder="의견을 적어 주세요. 쑤닐과 본인만 봅니다."></textarea><p class="m" role="status"></p><button type="button" class="go">보내기</button></div>';
  var q=function(s){ return x.querySelector(s); }, T=q('textarea'), M=q('.m'), G=q('.go'), close=function(){ x.parentNode&&x.parentNode.removeChild(x); d.removeEventListener('keydown',esc,true); }, esc=function(e){ if(e.key==='Escape'){ e.stopPropagation(); close(); } };
  function draw(r){ var l=q('.l'); l.textContent=''; (r.memos||[]).slice().reverse().forEach(function(y){ var o=d.createElement('div'), p=d.createElement('p'), b=d.createElement('div'), s=d.createElement('span'), c=d.createElement('button'), z=new Date(y.at); o.className='o'; p.textContent=y.x; s.textContent=(z.getMonth()+1)+'.'+z.getDate()+'('+'일월화수목금토'.charAt(z.getDay())+') '+('0'+z.getHours()).slice(-2)+':'+('0'+z.getMinutes()).slice(-2)+'에 남김'; c.type='button'; c.textContent='지우기'; c.onclick=function(){ if(c.textContent==='지우기'){ c.textContent='정말 지우기'; return; } go({do:'unmemo',k:y.k},'지웠습니다.'); }; b.appendChild(s); b.appendChild(c); o.appendChild(p); o.appendChild(b); l.appendChild(o); }); }
  function go(o,ok){ o.token=token(); o.i=i; G.disabled=true; M.style.color=''; M.textContent=ok?'잠시만 기다려 주세요.':'불러오는 중입니다.'; return post(o).then(function(r){ G.disabled=false; if(!r.ok) throw new Error(r.msg); draw(r); M.textContent=ok||''; return true; }).catch(function(e){ G.disabled=false; M.style.color='#a3380f'; M.textContent=/fetch|JSON|network/i.test(e.message)?'서버에 닿지 않습니다. 적은 글은 그대로 있으니 잠시 뒤 다시 눌러 주세요.':e.message; }); }
  q('.h span').textContent=t; T.value=sg(k)||''; T.oninput=function(){ ss(k,T.value); }; G.onclick=function(){ if(!T.value.trim()){ M.textContent='의견을 적어 주세요.'; T.focus(); return; } go({do:'memo',t:t,x:T.value},'남겼습니다.').then(function(y){ if(y){ T.value=''; r0.call(S,k); } }); };
  q('.x').onclick=close; x.addEventListener('pointerdown',function(e){ if(e.target===x) close(); }); d.addEventListener('keydown',esc,true); d.body.appendChild(x); go({do:'memos'}); T.focus(); }
function post(o){ return fetch(URL_,{method:'POST',body:JSON.stringify(o)}).then(function(r){ return r.json(); }); }
function spread(g){
  var a=g.sites, t=token(); clear();
  ss(G,JSON.stringify(g)); ls(C,String(Date.now()));
  if(a.contents&&KEY.contents) ss(KEY.contents,a.contents.k);
  if(a.snboard&&KEY.snboard) ss(KEY.snboard,JSON.stringify({id:a.snboard.id,role:a.snboard.role,k:a.snboard.k||null,m:a.snboard.m||null,tok:null,ks:a.snboard.ks||null,mo:a.snboard.mo||null}));
  if(a.hiddenpics&&KEY.hiddenpics) ss(KEY.hiddenpics,JSON.stringify({id:a.hiddenpics.id,role:a.hiddenpics.role,k:a.hiddenpics.k}));
  if(a.searchview&&KEY.searchview) ss(KEY.searchview,t);
  if(a.share&&KEY.share) ss(KEY.share,a.share.k); }
function seen(i,t,m){ var g=grant(), k='sn-sn', a={}, n=Date.now(), y=(m?'m|':'')+SITE+'|'+i; if(!g||g.admin||!i||!t||!SITE) return; try{ a=JSON.parse(sg(k)||'{}'); }catch(e){} if(n-(a[y]||0)<18e5) return; a[y]=n; ss(k,JSON.stringify(a));
  post({do:'see',token:token(),site:SITE,i:String(i).slice(0,90),t:String(t).slice(0,60),m:m?1:0}).catch(function(){}); }
var W=window; try{ if(window.top.location.origin===location.origin) W=window.top; }catch(e){}
function away(q){ W.location.replace('/'+q); }
function out(q){ var g=grant(); clear(); r0.call(S,T); r0.call(L,T); if(g&&g.sid){ ls('sn-x',g.sid); r0.call(L,'sn-x'); }
  W.addEventListener('pagehide',function(){ W.document.documentElement.style.visibility='hidden'; }); W.addEventListener('pageshow',function(e){ if(e.persisted) W.location.reload(); }); W.location.href='/'+(q||''); }
if(W===window) window.addEventListener('storage',function(e){ if(e.key!=='sn-x'||!e.newValue) return; var g=grant(); if(g&&g.sid===e.newValue){ clear(); r0.call(S,T); away('?bye=1'); } });
function logout(){ var t=token(), w, done=function(){ clearTimeout(w); out('?bye=1'); }; if(!t) return done(); w=setTimeout(done,8000); post({do:'logout',token:t}).then(done,done); }
function may(i){ var x=(grant()||{sites:{}}).sites[SITE], m=x&&x.mo; return !!(i&&x)&&(m?(m.x.indexOf(i)>=0)!==!!m.d:x.lv===3); }
function cat(k,ids){ var g=grant(), o={}; if(!g||!g.admin) return; o[k]=ids; post({do:'cat',token:token(),cat:o}).catch(function(){}); }
window.SSO={may:may,cat:cat,seen:seen,memo:memo,find:ON.indexOf('find')>=0,token:token,setT:setT,grant:grant,spread:spread,clear:clear,post:post,logout:logout,out:out,account:function(){ W.location.href='/#pw'; },home:function(){ W.location.href='/'; }};
var HOMES={snboard:['#ptnav button',/^콘텐츠 관리/],searchview:['#nav [data-a=nav][data-h=""]',/./]}, BOXES={snboard:'#workspane,#setpane,#snopane,#frame',hiddenpics:'#setup,.plist'}, tick=0;
var FS='sn-fs', leaving=false, wasFs=false, rqf=document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen, nfe=['fullscreenElement','webkitFullscreenElement'].map(function(n){ return (Object.getOwnPropertyDescriptor(Document.prototype,n)||{}).get; }).filter(Boolean);
function full(){ for(var i=0;i<nfe.length;i++){ var e=nfe[i].call(document); if(e) return e; } return null; }
function whole(){ return full()===document.documentElement; }
function canFs(){ return !!rqf&&(document.fullscreenEnabled||document.webkitFullscreenEnabled||false); }
function goFs(){ try{ var q=rqf.call(document.documentElement,{navigationUI:'hide'}); if(q&&q.catch) q.catch(function(){}); }catch(e){} }
function fsToggle(){ if(whole()){ r0.call(S,FS); (document.exitFullscreen||document.webkitExitFullscreen).call(document); } else { ss(FS,'1'); goFs(); } }
function onHide(){ leaving=true; } function onShow(){ leaving=false; }
function onFs(){ var e=full(); if(!e&&wasFs&&!leaving) r0.call(S,FS); wasFs=whole()||(!!e&&wasFs); }
function onTap(e){ if(SITE==='hiddenpics'||!e.isTrusted||!sg(FS)||full()||!canFs()||(e.target.closest&&e.target.closest('a[href],video,#fs,#sn-tl button:not(.u):not(.d),.sn-home'))) return; setTimeout(function(){ if(!leaving&&!full()) goFs(); },0); }
function arm(){ window.addEventListener('pagehide',onHide); window.addEventListener('pageshow',onShow); window.addEventListener('click',onTap,true); ['fullscreenchange','webkitfullscreenchange'].forEach(function(n){ document.addEventListener(n,onFs); });
  if(SITE==='snboard'||SITE==='hiddenpics'&&/admin/.test(location.pathname)) ['fullscreenElement','webkitFullscreenElement'].forEach(function(n){ if(n in document) Object.defineProperty(document,n,{configurable:true,get:function(){ return whole()?null:full(); }}); }); }
function mineOf(){ return SITE==='share'&&/[?&]i=/.test(location.search); }
function canBack(){ var n=window.navigation; return n&&'canGoBack' in n?n.canGoBack:history.length>1; }
function back(){ var up=!SITE?'':SITE==='share'?(mineOf()?'./list.html':''):SITE==='contents'&&/(view|video)\.html$/.test(location.pathname)?'./':'/', w=window, x=document.getElementById('setup'), moved=false, E=['popstate','hashchange','pagehide','beforeunload'], hit=function(){ moved=true; };
  if(SITE==='hiddenpics'&&x&&x.offsetWidth){ x=document.getElementById('brand'); if(x) return x.click(); }
  if(!canBack()){ if(up) w.location.replace(up); return; }
  if(!w.navigation&&up&&![].some.call(document.querySelectorAll('iframe'),function(f){ return f.offsetWidth; })){ E.forEach(function(n){ w.addEventListener(n,hit); }); setTimeout(function(){ E.forEach(function(n){ w.removeEventListener(n,hit); }); if(!moved) w.location.replace(up); },1200); }
  history.back(); }
function reload(){ var i=(location.search.match(/d=([0-9a-f]+)/)||[])[1]; if(SITE==='contents'&&i&&/view\.html$/.test(location.pathname)) ss('contents-y',i+' '+(window.pageYOffset||0)); location.reload(); }
window.SSO.back=back; window.SSO.reload=reload;
function ico(p){ return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+p+'"/></svg>'; }
var I={k:ico('M19 12H5M11 6l-6 6 6 6'),r:ico('M20 11a8 8 0 1 0-2.3 6.3M20 4.5V11h-6.5'),f:ico('M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'),x:ico('M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5'),m:ico('M5 12h.01M12 12h.01M19 12h.01')};
function has(){ var p=location.pathname; return (SITE==='contents'||SITE==='share')&&/(video|play)\.html$/.test(p)?'krf':SITE==='hiddenpics'?(/admin/.test(p)?'r':'rf'):''; }
function tools(){
  if(W!==window||!document.body) return; arm(); clearInterval(tick); var d=document, x=d.getElementById('sn-tl'); if(x) x.parentNode.removeChild(x); x=d.getElementById('sn-tl-css'); if(x) x.parentNode.removeChild(x);
  x=d.createElement('style'); x.id='sn-tl-css'; x.textContent='#sn-tl{position:fixed;right:14px;bottom:14px;z-index:'+({contents:35,share:35,searchview:10}[SITE]||20)+';display:flex;flex-direction:column;gap:8px}#sn-tl button{all:unset;box-sizing:border-box;width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,.94);border:1px solid #b9c6be;box-shadow:0 1px 6px rgba(0,0,0,.16);color:#14553d;font:700 18px/40px system-ui,"Malgun Gothic",sans-serif;text-align:center;cursor:pointer;-webkit-tap-highlight-color:transparent}#sn-tl button.h,#sn-tl button.c,#sn-tl button.p{font-size:14px}#sn-tl svg{display:block;width:20px;height:20px;margin:10px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}#sn-tl .m svg{stroke-width:3.4}#sn-tl .sn-tg{display:flex;flex-direction:column;gap:8px}#sn-tl .sn-tg:empty,#sn-tl:not(.nar) .m{display:none}#sn-tl.nar .sn-tg{position:absolute;right:100%;top:0;margin-right:8px;flex-direction:row;display:none}#sn-tl.nar.open .sn-tg{display:flex}#sn-tl.nar.open .m{background:#14553d;color:#fff}'+(/Web0S|WebOS|SmartTV|Tizen/i.test(navigator.userAgent)?'#sn-tl{gap:12px;right:20px}#sn-tl .sn-tg{gap:12px}#sn-tl button{width:58px;height:58px;font-size:25px;line-height:56px}#sn-tl button.h{font-size:19px}#sn-tl svg{width:28px;height:28px;margin:14px}':'')+'#sn-tl button:hover{background:#e6f1eb}#sn-tl button:focus-visible{outline:3px solid #1f7a55;outline-offset:1px}#sn-tl button.end{color:#a9b4ae;cursor:default}#sn-tl button[hidden],#sn-tl.off{display:none}@media print{#sn-tl{display:none!important}html[style*=zoom]{zoom:1!important}}'; d.head.appendChild(x);
  var box=d.createElement('div'), grp=d.createElement('div'), b={}, own=has(); box.id='sn-tl'; box.className='off'; grp.className='sn-tg'; box.appendChild(grp); [['k','','뒤로 가기'],['r','','새로고침'],['f','','전체화면'],['p','인쇄','인쇄하기'],['m','','뒤로 가기, 새로고침, 전체화면, 인쇄'],['c','의견','의견 남기기'],['h','홈','첫 화면으로'],['u','↑','맨 위로'],['d','↓','맨 아래로']].forEach(function(k){ var e=b[k[0]]=d.createElement('button'); e.type='button'; e.className=k[0]; if(k[1]) e.textContent=k[1]; else e.innerHTML=I[k[0]]; e.title=k[2]; e.setAttribute('aria-label',k[2]); e.hidden=true; ('krfp'.indexOf(k[0])<0?box:grp).appendChild(e); }); d.body.appendChild(box);
  function seen(e){ var r=e.getBoundingClientRect(); return r.width>0&&r.height>0&&r.right>4&&r.left<innerWidth-4&&r.bottom>4&&r.top<innerHeight-4; }
  function room(e){ return e.scrollHeight-e.clientHeight; }
  function boxes(){ var a=[], q=BOXES[SITE]; if(q) [].forEach.call(d.querySelectorAll(q),function(e){ if(!seen(e)) return; if(e.tagName==='IFRAME'){ try{ e=e.contentDocument.scrollingElement; }catch(x){ return; } if(!e) return; } a.push(e); }); a.push(d.scrollingElement||d.documentElement); return a.filter(function(e){ return room(e)>8; }); }
  function home(){ var h=HOMES[SITE], e=h&&d.querySelector(h[0]); if(SITE==='contents') return /view\.html$/.test(location.pathname)?function(){ location.href='./'; }:null; if(mineOf()) return /play\.html$/.test(location.pathname)?null:function(){ location.href='./list.html'; };    return e&&h[1].test(e.textContent.trim())&&e.getAttribute('aria-current')!=='page'&&!e.classList.contains('on')&&!seen(e)?function(){ e.click(); }:null; }
  function paper(){ return (SITE==='contents'&&/view\.html$/.test(location.pathname)||SITE==='share'&&/read\.html$/.test(location.pathname))&&!/Web0S|WebOS|SmartTV|Tizen/i.test(navigator.userAgent)&&![].some.call(d.querySelectorAll('button'),function(e){ return e!==b.p&&e.textContent.trim()==='인쇄'&&e.offsetWidth; }); }
  function jump(down){ var n=0; (function go(){ boxes().forEach(function(e){ e.scrollTop=down?e.scrollHeight:0; }); if(++n<4&&down) setTimeout(go,n*160); else draw(); })(); draw(); }
  function busy(px,py,still){ var c=d, w=window, e; for(;;){ e=c.elementFromPoint(px,py); if(!e||e.tagName!=='IFRAME') break; var r=e.getBoundingClientRect(); try{ c=e.contentDocument; w=e.contentWindow; }catch(x){ return false; } if(!c) return false; px-=r.left; py-=r.top; }
    if(still&&e&&e.closest&&e.closest('button,a,input,select,textarea,video,label')) return true;
    for(;e&&e!==c.documentElement;e=e.parentElement){ var o=w.getComputedStyle(e).position; if(o==='fixed'||o==='sticky'){ var q=e.getBoundingClientRect(); if(q.width*q.height<w.innerWidth*w.innerHeight*.6) return true; } } return false; }
  function place(still){ var z=+getComputedStyle(d.documentElement).zoom||1, r=box.getBoundingClientRect(), H=r.height, y, ok=false; box.style.pointerEvents='none'; [].forEach.call(box.children,function(e){ e.style.pointerEvents='none'; });
    for(var up=14;up<innerHeight*.6;up+=8){ ok=true; for(y=-H;ok&&y<18;y+=14) if(busy(r.left-3,innerHeight-up+Math.min(y,4),still)||busy(r.left+r.width/2,innerHeight-up+Math.min(y,4),still)||busy(Math.min(r.right+3,innerWidth-1),innerHeight-up+Math.min(y,4),still)) ok=false; if(ok) break; }
    box.style.pointerEvents=''; [].forEach.call(box.children,function(e){ e.style.pointerEvents=''; }); up=(ok?up:14)/z; if(Math.abs(parseFloat(box.style.bottom||14)-up)>1) box.style.bottom=up+'px'; }
  var last='';
  function draw(){ var h=home(), L=boxes(), long=L.reduce(function(n,e){ return n+room(e); },0)>240, A=d.activeElement, type=A&&innerWidth<900&&/^(TEXTAREA|INPUT)$/.test(A.tagName)&&!/^(checkbox|radio|button)$/.test(A.type);
    var gs=mineOf()&&/read\.html$/.test(location.pathname)&&!/Web0S|WebOS|SmartTV|Tizen/i.test(navigator.userAgent)&&(grant()||{sites:{}}).sites.share; b.c.hidden=!(gs&&may((/[?&]i=([0-9a-f]+)/.exec(location.search)||[])[1]));
    b.h.hidden=!h; b.u.hidden=b.d.hidden=!long;
    var hp=SITE==='hiddenpics'&&!/admin/.test(location.pathname), g=grant(), play=hp&&!['home','setup'].some(function(i){ var e=d.getElementById(i); return e&&e.offsetWidth; });
    b.k.hidden=own.indexOf('k')>=0||((!SITE||SITE==='share'&&!mineOf())&&!canBack())||play||(hp&&!(g&&g.links&&g.links.length>1)); b.r.hidden=own.indexOf('r')>=0; b.f.hidden=own.indexOf('f')>=0||!canFs(); b.p.hidden=!paper();
    var fx=whole()?'x':'f'; if(b.f.getAttribute('data-i')!==fx){ b.f.setAttribute('data-i',fx); b.f.innerHTML=I[fx]; b.f.title=fx==='x'?'전체화면 끝내기':'전체화면'; b.f.setAttribute('aria-label',b.f.title); }
    var cnt=['k','r','f','p'].filter(function(n){ return !b[n].hidden; }).length, nar=cnt>1&&(innerWidth<900||innerHeight<520); box.classList.toggle('nar',nar); if(!nar) box.classList.remove('open'); b.m.hidden=!nar; grp.style.display=cnt?'':'none';
    var off=(!h&&!long&&!cnt&&b.c.hidden)||type||(SITE&&!g); box.classList.toggle('off',!!off); if(off) return;
    b.u.classList.toggle('end',L.every(function(e){ return e.scrollTop<4; })); b.d.classList.toggle('end',L.every(function(e){ return e.scrollTop>room(e)-4; })); place(!long); }
  b.h.onclick=function(){ var f=home(); if(f) f(); }; b.c.onclick=function(){ memo((/[?&]i=([0-9a-f]+)/.exec(location.search)||[])[1],d.title||'글'); }; b.u.onclick=function(){ jump(false); }; b.d.onclick=function(){ jump(true); }; b.k.onclick=back; b.r.onclick=reload; b.p.onclick=function(){ box.classList.remove('open'); window.print(); }; b.f.onclick=function(){ box.classList.remove('open'); fsToggle(); }; b.m.onclick=function(){ b.m.setAttribute('aria-expanded',String(box.classList.toggle('open'))); };
  d.addEventListener('pointerdown',function(e){ if(!box.contains(e.target)) box.classList.remove('open'); },true); ['fullscreenchange','webkitfullscreenchange'].forEach(function(n){ d.addEventListener(n,function(){ if(box.isConnected) draw(); }); });
  draw(); tick=setInterval(function(){ if(!d.hidden) draw(); },500); }
window.SSO.tools=tools; document.addEventListener('DOMContentLoaded',function(){ if(!SITE||ON.indexOf(SITE)>=0) tools(); });
if(!SITE||ON.indexOf(SITE)<0) return;
function halt(html){ document.write((html||'<style>html{visibility:hidden}</style>')+'<plaintext hidden>'); throw new Error('쑤닐홈으로 갑니다'); }
function ask(){ var l=W.location; away('?to='+encodeURIComponent(l.pathname+l.search+l.hash)); halt(); }
var B={share:{out:'#out'},snboard:{out:'#ptlock,#ptlock2,#lock',me:'#ptpw,#pwsave,#pwcput'},hiddenpics:{out:'#logout,#h_out',me:'#pwbtn,#h_pw,#pwgo'},contents:{out:'#out'},searchview:{out:'[data-a=out]'}}[SITE]||{};
window.addEventListener('click',function(e){ var x=e.target&&e.target.closest?e.target:null, f=x&&x.closest('.sn-home')?window.SSO.home:x&&B.out&&x.closest(B.out)?logout:x&&B.me&&x.closest(B.me)?window.SSO.account:null; if(f){ e.preventDefault(); e.stopImmediatePropagation(); f(); } },true);
var g=grant(), t=token();
if(!t||!g||!g.sites[SITE]) ask();
if(W===window){
  N+='-'+SITE; ['pointerdown','keydown'].forEach(function(k){ window.addEventListener(k,function(e){ if(e.isTrusted) r0.call(S,N); },true); });
  var now=Date.now(), a=[]; try{ a=JSON.parse(sg(N)||'[]'); }catch(e){} a=a.filter(function(x){ return now-x<10000; }); a.push(now); ss(N,JSON.stringify(a));
  if(a.length===3){ clear(); ask(); }
  if(a.length>5){ clear(); r0.call(S,N); halt('<meta name="viewport" content="width=device-width,initial-scale=1"><p style="font:18px/1.7 system-ui,sans-serif;text-align:center;padding:3em 1.2em;color:#1d2421">페이지를 열지 못했습니다.<br>잠시 뒤 다시 열어 주세요.<br><br><a href="/" style="color:#1f5c43;font-weight:600">쑤닐홈으로</a></p>'); } }
if(!sg(KEY[SITE])) spread(g);
if(W===window&&B.out&&g.links&&g.links.length>1&&!(g.two===false&&g.name==='손님')) document.addEventListener('DOMContentLoaded',function(){
  function put(){ [].forEach.call(document.querySelectorAll(B.out),function(x){ var b=x.previousElementSibling; if(b&&b.classList.contains('sn-home')) return;
    b=x.cloneNode(false); ['id','title','data-a','aria-label'].forEach(function(n){ b.removeAttribute(n); }); b.classList.add('sn-home'); b.textContent='쑤닐홈';
    var P=x.parentNode, w=P; if(SITE==='searchview') P.style.whiteSpace='nowrap';
    if(SITE==='hiddenpics'){ P.style.flexWrap='wrap'; w=document.createElement('span'); w.style.cssText='display:inline-flex;gap:6px;white-space:nowrap'; P.insertBefore(w,x); w.appendChild(x); }
    w.insertBefore(b,x); new MutationObserver(function(){ if(b.parentNode===w&&x.parentNode===w&&x.previousElementSibling!==b) w.insertBefore(b,x); }).observe(w,{childList:true});
    new MutationObserver(function(){ b.hidden=x.hidden; b.style.display=x.style.display; }).observe(x,{attributes:true,attributeFilter:['hidden','style']}); }); }
  if(SITE==='snboard') document.head.appendChild(document.createElement('style')).textContent='.pt-foot{grid-template-columns:max-content 1fr;column-gap:10px!important}.pt-foot>*{grid-column:1/-1}.pt-foot>.sn-home{grid-column:1}.pt-foot>.sn-home+.lock{grid-column:2}';
  put(); var m=SITE==='searchview'&&document.getElementById('me'); if(m) new MutationObserver(put).observe(m,{childList:true}); });
if(SITE==='searchview') document.addEventListener('DOMContentLoaded',function(){ var x=document.getElementById('gate'); if(!x) return; var o=new MutationObserver(function(){ if(x.hidden) return; o.disconnect(); x.textContent='확인하는 중입니다.';
  post({do:'check',token:token()}).then(function(r){ if(!r.ok&&r.err==='out') return out('?out=1'); x.innerHTML='<p style="padding:2em 1em;text-align:center">이 계정은 네이버 검색량에 등록되어 있지 않거나, 서버가 바쁩니다.<br><a href="/">쑤닐홈으로</a></p>'; },function(){ x.textContent='로그인 서버에 닿지 않습니다. 잠시 뒤 새로고침해 주세요.'; }); }); o.observe(x,{attributes:true,attributeFilter:['hidden']}); });
var busy=0, gone=0; window.addEventListener('pagehide',function(){ gone=1; if(busy) ls(C,'0'); busy=0; }); window.addEventListener('pageshow',function(){ gone=0; });
var PV=g.pv||0;
function pv(n){ if(n===PV) return; PV=n; ls('sn-pv',g.id+' '+n);
  post({do:'open',token:token()}).then(function(r){ if(!r.ok){ if(r.err==='out') out('?out=1'); else PV=-1; return; } var was=JSON.stringify(g.sites[SITE]); if(!r.sites[SITE]){ spread(r); away(''); return; } if(JSON.stringify(r.sites[SITE])===was){ var a={}; Object.keys(NAMES).forEach(function(k){ a[k]=sg(k); }); spread(r); Object.keys(a).forEach(function(k){ if(a[k]!==null) ss(k,a[k]); }); g=r; return; } spread(r); W.location.reload(); },function(){ PV=-1; }); }
function check(){
  if(document.hidden) return; var n=Date.now(), tk=token(); if(!tk) return out(''); if(busy||n-(+lg(C)||0)<3e5) return; busy=1; ls(C,String(n));
  post({do:'check',token:tk}).then(function(r){ busy=0; if(r.ok){ ls(C+'k',String(Date.now())); if(r.pv!==undefined) pv(r.pv); } else if(r.err==='out') out('?out=1'); },function(){ if(gone) return; busy=0; ls(C,String(Date.now()-24e4)); if(Date.now()-Math.max(+lg(C+'k')||0,g.at||0)>432e5) out('?out=1'); }); }
if(W===window){ setInterval(check,30000); document.addEventListener('visibilitychange',check); window.addEventListener('pageshow',check);
  window.addEventListener('storage',function(e){ if(e.key!=='sn-pv'||!e.newValue) return; var a=e.newValue.split(' '); if(a[0]===g.id) pv(+a[1]); });
  var WHAT={snboard:function(){ var m=/^#\/[mrbv]\/([^\/]+)/.exec(location.hash), e=document.querySelector('#ptwork .pk-t'); return m&&e&&e.textContent.trim()?[decodeURIComponent(m[1]),e.textContent.trim()]:null; },
    searchview:function(){ var e=document.querySelectorAll('#view .crumb a,#view .crumb b')[1], q=new URLSearchParams(location.hash.slice(1)); return e&&(q.get('j')||q.get('l')||/[?&]s=/.test(location.search)&&!location.hash.slice(1))?[q.get('j')||e.textContent.trim(),e.textContent.trim()]:null; }}[SITE], was='';
  if(WHAT&&!g.admin) setInterval(function(){ if(document.hidden) return; var x=null; try{ x=WHAT(); }catch(e){} var k=x?x[0]:''; if(k&&k===was) seen(x[0],x[1]); was=k; },3000);
  if(SITE==='snboard'&&g.sites.snboard.role==='review'){ var mt=0, set1=P.setItem; P.setItem=function(n,v){ if(/^rvm:/.test(n)&&v&&v!=='{}'&&v!=='[]'){ clearTimeout(mt); mt=setTimeout(function(){ var x=null; try{ x=WHAT(); }catch(e){} if(x) seen(x[0],x[1],1); },4000); } return set1.call(this,n,v); }; }
  window.addEventListener('storage',function(e){ if(e.key===T) setTimeout(function(){ if(!token()) out('?out=1'); },1500); }); }
})();
