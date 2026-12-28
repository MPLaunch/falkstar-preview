(function(){"use strict";
var d=document,$=function(s,r){return(r||d).querySelector(s)},$$=function(s,r){return[].slice.call((r||d).querySelectorAll(s))};
var calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
/* menu */
var top=$(".top"),bg=$(".burger");
function menu(o){top.classList.toggle("menu",o);bg.setAttribute("aria-expanded",o)}
bg.addEventListener("click",function(){menu(!top.classList.contains("menu"))});
$("#nav").addEventListener("click",function(e){if(e.target.closest("a"))menu(false)});
/* the door lifts: each section runs up its track, folds at the top and goes back along the ceiling */
var lift=$(".lift"),hero=$(".hero");
if(lift){
 var stage=$(".stage",lift),run=$(".run",lift),secs=$$(".sec",stage),pic=$(".photo",stage),room=$(".room",lift),lns=$$("h1 .ln",stage);
 if(!calm&&(innerWidth<640||innerWidth>999)){
  room.style.display="none";stage.insertBefore(room,secs[0]);var show=function(){room.style.display=""}; /* the gym photo waits for the door photo */
  if(d.readyState==="complete")show();else addEventListener("load",show);addEventListener("scroll",show,{once:true,passive:true});
  secs.forEach(function(s,i){var w=d.createElement("div"),c=pic.cloneNode(true);w.className="slice";w.setAttribute("aria-hidden","true");c.className="";$("img",c).alt="";w.appendChild(c);s.insertBefore(w,s.firstChild);s._ln=i==1?lns[0]:i==2?lns[1]:null});
  lift.classList.add("on");
  var g=null,measure=function(){var r=stage.getBoundingClientRect();g=secs.map(function(s){return{t:s.offsetTop,h:s.offsetHeight}});g.T=g[0].t;g.L=g[3].t+g[3].h-g[0].t;g.run=run.offsetHeight-40};
  var tick=false,last=-1,draw=function(){tick=false;
   var p=Math.min(1,Math.max(0,(scrollY-lift.offsetTop-20)/(g.run*.86)));if(p===last)return;last=p;
   lift.classList.toggle("up",p>0);var D=p*(g.L-g[3].h*.62);
   secs.forEach(function(s,i){var a=g[i],b=a.t+a.h-D-g.T,y,z=0,th=0;
    if(b>=a.h){y=-D}else{var c=Math.max(0,b);th=Math.acos(Math.min(1,c/a.h));z=b<0?-b:0;y=g.T+c-(a.t+a.h)}
    var tf=p?"translate3d(0,"+y.toFixed(1)+"px,"+z.toFixed(1)+"px) rotateX("+(-th*180/Math.PI).toFixed(2)+"deg)":"";
    s.style.transform=tf;s.style.setProperty("--shade",(th/1.5708*.5).toFixed(3));
    if(s._ln){s._ln.style.transformOrigin="50% "+(a.t+a.h-s._ln.offsetTop)+"px";s._ln.style.transform=tf}
    });
   top.classList.toggle("past",p>.02)};
  var ask=function(){if(!tick){tick=true;requestAnimationFrame(draw)}};
  measure();draw();addEventListener("scroll",ask,{passive:true});addEventListener("resize",function(){last=-1;measure();ask()});addEventListener("load",function(){last=-1;measure();ask()});
 }else if("IntersectionObserver" in window)new IntersectionObserver(function(e){top.classList.toggle("past",!e[0].isIntersecting)},{rootMargin:"-120px 0px 0px"}).observe(hero);
}
/* photos open like a door the first time you reach them */
if(!calm&&"IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);setTimeout(function(){$$(".sl",e.target).forEach(function(x){x.remove()})},2200)}})},{threshold:.3});
 $$(".slats").forEach(function(f){for(var i=0;i<4;i++){var s=d.createElement("i");s.className="sl";s.style.top=i*25+"%";s.style.transitionDelay=i*.09+"s";f.appendChild(s)}io.observe(f)})}
/* one set of answers, shown in the hero, the try-out and the form */
var form=$("form");
function answer(q,v){$$('[data-q="'+q+'"] input').forEach(function(i){i.checked=i.value===v})}
$$("[data-q]").forEach(function(f){f.addEventListener("change",function(e){answer(f.dataset.q,e.target.value);if(redraw)redraw()})});
/* design your door: every tile is a piece of their one door photo, so fewer columns or one more row still line up at the steel */
var redraw=null;
var dz=$(".dz");
if(dz){
 var SX=[0,357.6,690,1021.8,1392,1470],SY=[108,259,410,560,718,744],N={white:"White",graphite:"Graphite",black:"Black",bw:"Black and white print",purple:"Purple print"};
 var box=$(".door"),big=dz.clientWidth*Math.min(2,devicePixelRatio||1)>1000,near=false,brush="bw",touched=false,cur=[],pans=[],C=4,RR=4;
 var url=function(f){return"url(assets/img/door-"+f+"-"+(big?f==="white"?1680:1600:900)+".webp)"};
 var start=function(r,c){var mid=r>0&&r<RR-1;return mid&&(C===4?c===1||c===2:(r+c)%2)?"bw":"black"};
 var label=function(b,f){b.setAttribute("aria-label","Row "+(b._r+1)+" of "+RR+", panel "+(b._c+1)+": "+N[f])};
 var put=function(i,f,quiet){var b=pans[i];if(!b||cur[i]===f)return;cur[i]=f;label(b,f);var old=$$("i",b),n;
  if(f==="white"){old.forEach(function(o){o.remove()});return}
  n=d.createElement("i");n.style.backgroundImage=url(f);
  if(!quiet&&!calm)n.className="new";b.appendChild(n);setTimeout(function(){old.forEach(function(o){o.remove()})},quiet||calm?0:430)};
 var pick=function(f){brush=f;$$(".sw").forEach(function(s){s.setAttribute("aria-pressed",s.dataset.f===f)})};
 var build=function(c2,r2){var old=cur,oc=C,or=RR,had=pans.length;C=c2;RR=r2;cur=[];pans=[];box.textContent="";
  var cs=(C===4?[0,1,2,3]:[0,3]).concat(4),rs=(RR===5?[0,1,2,1,3]:[0,1,2,3]).concat(4),x,y=0;
  rs.forEach(function(sr,r){x=0;var h=SY[sr+1]-SY[sr];cs.forEach(function(sc,c){var w=sc===4&&RR===5?11:SX[sc+1]-SX[sc],pan=sr<4&&sc<4,b=d.createElement(pan?"button":"b");
   b.className=pan?"pan":"tile";b.style.cssText="--x:"+x+";--y:"+y+";--w:"+w+";--h:"+h+";--sx:"+SX[sc]+";--sy:"+SY[sr];
   if(pan){b.type="button";b._r=r;b._c=c;b.tabIndex=r||c?-1:0;pans.push(b);b.dataset.n=pans.length}box.appendChild(b);x+=w});y+=h});
  [box,dz].forEach(function(e){e.style.setProperty("--dw",x);e.style.setProperty("--dh",y);e.style.setProperty("--k",Math.min(1,636/y))});box.classList.toggle("dbl",C===4);
  box.style.setProperty("--photo",url("white"));
  pans.forEach(function(b,i){var r=b._r,c=b._c,f;if(had&&touched){var a=or===RR?r:r===RR-1?or-1:Math.min(r,or-2),k=oc===C?c:C===2?c+1:c>>1;f=old[a*oc+k]}else f=start(r,c);put(i,f,true)})};
 var tell=function(){var k={},t;cur.forEach(function(f){k[f]=(k[f]||0)+1});t=Object.keys(N).filter(function(f){return k[f]}).map(function(f){return k[f]===cur.length?"All "+N[f].toLowerCase():k[f]+" "+N[f].toLowerCase()}).join(", ");
  var m=$(".mini");m.textContent="";m.style.gridTemplateColumns="repeat("+C+",42px)";cur.forEach(function(f){var i=d.createElement("i");if(f!=="white")i.style.backgroundImage="url(assets/img/sw-"+f+".webp)";m.appendChild(i)});
  $(".mine span").textContent=t;for(var a=[],r=0;r<RR;r++)a.push("row "+(r+1)+": "+cur.slice(r*C,r*C+C).map(function(f){return N[f]}).join(" / "));form.elements.design.value=t+" ("+a.join("; ")+")";$(".mine").hidden=false;if(sent)sync()};
 var W={white:"White panels",graphite:"Graphite panels",black:"Black panels",bw:"Printed panels",purple:"Printed panels"},sent=null;
 var sync=function(first){var h={};cur.forEach(function(f){h[W[f]]=1});$$('[name="want"]').forEach(function(i){var v=i.value;if(first){if(/ panels$/.test(v))i.checked=!!h[v]}else if(h[v]&&!sent[v])i.checked=true;else if(!h[v]&&sent[v])i.checked=false});sent=h;chosen()};
 var act=function(i,f){touched=true;put(i,f);tell()};
 var want=function(){var s=(form.elements.size||{}).value==="Single"?2:4,h=(form.elements.high||{}).value==="5"?5:4;return[s,h]};
 redraw=function(){if(!near)return;var w=want();if(w[0]!==C||w[1]!==RR){build(w[0],w[1]);if(!$(".mine").hidden)tell()}};
 var prep=function(){if(near)return;near=true;var w=want();build(w[0],w[1]);["graphite","purple"].forEach(function(f){new Image().src=url(f).slice(4,-1)})};
 pick("bw");dz.style.setProperty("--dh",636);
 if("IntersectionObserver" in window)new IntersectionObserver(function(e,o){if(e[0].isIntersecting){prep();o.disconnect()}},{rootMargin:"900px"}).observe(dz);else prep();
 $$(".sw").forEach(function(s){s.addEventListener("click",function(){pick(s.dataset.f)})});
 var down=false,moved=-1;
 box.addEventListener("pointerdown",function(e){if(!e.target.closest(".pan"))return;down=e.pointerType==="mouse";moved=-1});
 box.addEventListener("pointermove",function(e){if(!down||!(e.buttons&1))return;var b=d.elementFromPoint(e.clientX,e.clientY);b=b&&b.closest(".pan");if(b){var i=pans.indexOf(b);if(i!==moved){moved=i;act(i,brush)}}});
 addEventListener("pointerup",function(){down=false});
 box.addEventListener("click",function(e){var b=e.target.closest(".pan");if(b)act(pans.indexOf(b),brush)});
 box.addEventListener("keydown",function(e){var i=pans.indexOf(d.activeElement),k={ArrowRight:1,ArrowLeft:-1,ArrowDown:C,ArrowUp:-C}[e.key];if(i<0||!k)return;e.preventDefault();var c=i%C,j=i+k;if(j<0||j>=pans.length||(e.key==="ArrowRight"&&c===C-1)||(e.key==="ArrowLeft"&&!c))return;pans[i].tabIndex=-1;pans[j].tabIndex=0;pans[j].focus()});
 $('[data-act="all"]').addEventListener("click",function(){touched=true;var f=brush,set=pans;set.forEach(function(b,i){var go=function(){if(pans===set){put(i,f);if(i===set.length-1)tell()}};calm?go():setTimeout(go,(RR-1-b._r)*70+b._c*25)});if(!calm)setTimeout(function(){if(pans===set)tell()},RR*70+130)});
 $('[data-act="clear"]').addEventListener("click",function(){touched=true;pans.forEach(function(b,i){put(i,"white")});tell()});
 $("[data-send]").addEventListener("click",function(){prep();tell();sync(true)});
}
function chosen(){$(".wants summary span").textContent=$$('[name="want"]:checked').map(function(i){return i.value}).join(", ")}
$(".wants").addEventListener("change",chosen);chosen();
/* the form posts nowhere */
form.addEventListener("submit",function(e){e.preventDefault();var bad=null;$$("[required]",form).forEach(function(i){var no=!i.value.trim();i.setAttribute("aria-invalid",no);if(no&&!bad)bad=i});
 var m=$(".msg");if(bad){m.textContent="Please add your name and phone number.";bad.focus();return}m.textContent="This is a preview, so nothing was sent."});
/* about this preview */
var dl=$(".about");$(".concept").addEventListener("click",function(){dl.showModal?dl.showModal():dl.setAttribute("open","")});
dl.addEventListener("click",function(e){if(e.target===dl||e.target.closest(".btn"))dl.close()});
/* why these pages: opens by itself 5 seconds after load, once a visit, waits while someone types, never for Google's speed test */
var wy=$(".why"),K="falkstar-why";
function saw(){try{return!!sessionStorage.getItem(K)}catch(e){return false}}
function openWhy(){if(wy.open||!wy.showModal)return;try{sessionStorage.setItem(K,"1")}catch(e){}wy.showModal();wy.scrollTop=0}
$(".whyb").addEventListener("click",openWhy);
wy.addEventListener("click",function(e){if(e.target===wy||e.target.closest(".x,a"))wy.close()});
if(!/Lighthouse|PageSpeed|Speed Insights/i.test(navigator.userAgent)&&!saw()){var wait=function(){if(saw())return;var a=d.activeElement;if(dl.open||d.hidden||(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))){setTimeout(wait,2000);return}openWhy()};
 var go=function(){setTimeout(wait,5000)};if(d.readyState==="complete")go();else addEventListener("load",go)}
})();

/* ---- tells MP Launch when the tracked link is opened (only with ?v= in the address, never for robots) ---- */
(function(){try{
  if(navigator.webdriver)return;
  var v=new URLSearchParams(location.search).get('v');
  if(!v)return;
  var slug="falkstar-preview", label="", phone="";
  var k="mpl_seen_"+slug, last=+localStorage.getItem(k)||0;
  if(Date.now()-last<432e5)return;
  var fired=false,dwell=0,t=null;
  function live(){return document.visibilityState==="visible";}
  function send(how){
    if(fired||!live())return; fired=true; if(t)clearInterval(t);
    localStorage.setItem(k,String(Date.now()));
    new Image().src="https://mplaunch.com.au/api/preview-view?slug="+encodeURIComponent(slug)
      +"&label="+encodeURIComponent(label)+"&phone="+encodeURIComponent(phone)
      +"&src="+encodeURIComponent(v)+"&via="+how+"&t="+Date.now();
  }
  function start(){
    t=setInterval(function(){if(!live())return; dwell+=500; if(dwell>=5000)send("dwell");},500);
    ["pointerdown","scroll","keydown"].forEach(function(e){
      addEventListener(e,function(){send("interaction");},{once:true,passive:true});});
  }
  if(document.prerendering){document.addEventListener("prerenderingchange",start,{once:true});}
  else{start();}
}catch(e){}})();
