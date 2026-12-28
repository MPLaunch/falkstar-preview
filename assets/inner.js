(function(){"use strict";
/* inner pages: every tool writes one line (or one tick) into the quote form, and takes it out again */
var d=document,$=function(s,r){return(r||d).querySelector(s)},$$=function(s,r){return[].slice.call((r||d).querySelectorAll(s))};
var form=$("form"),box=form&&$(".added",form);if(!box)return;
function note(k,label,text,undo){var p=$('[data-k="'+k+'"]',box);if(!text){if(p)p.remove();return}
 if(!p){p=d.createElement("p");p.dataset.k=k;var b=d.createElement("b"),s=d.createElement("span"),x=d.createElement("button"),i=d.createElement("input");b.textContent=label;x.type="button";x.textContent="Remove";x.setAttribute("aria-label","Remove "+label.toLowerCase());i.type="hidden";i.name=k;[b,s,x,i].forEach(function(e){p.appendChild(e)});x.addEventListener("click",undo);box.appendChild(p)}
 $("span",p).textContent=text;$("input",p).value=text}
var wants=$(".wants",form);
function want(v){return $$('[name="want"]',form).filter(function(i){return i.value===v})[0]}
function chip(v,on){var i=want(v);if(!i||i.checked===on)return;i.checked=on;wants.dispatchEvent(new Event("change",{bubbles:true}))}
function val(n){var r=form.elements[n];return r&&r.value||""}
/* insulation: pick by what matters */
var tb=$(".tabs2");
if(tb){var arts=$$(".arts article"),puts=$$(".put");
 tb.addEventListener("click",function(e){var t=e.target.closest("button");if(!t)return;$$("button",tb).forEach(function(x){x.setAttribute("aria-pressed",x===t)});arts.forEach(function(a){a.classList.toggle("on",a.dataset.p===t.dataset.t)})});
 var paint=function(){puts.forEach(function(p){var on=want(p.dataset.chip).checked;p.setAttribute("aria-pressed",on);p.textContent=on?"On your quote. Take it off":"Add to my quote"})};
 puts.forEach(function(p){p.addEventListener("click",function(){chip(p.dataset.chip,!want(p.dataset.chip).checked);chip("Insulation panels",!puts.some(function(q){return want(q.dataset.chip).checked}));paint()})});
 wants.addEventListener("change",paint);paint()}
/* seals: tap the daylight */
var gd=$(".gapd");
if(gd){var G=[["left","left side"],["top","top"],["right","right side"]],on={};
 var gaps=function(){G.forEach(function(g){gd.classList.toggle("s-"+g[0],!!on[g[0]]);var b=$('.gb [data-g="'+g[0]+'"]');b.setAttribute("aria-pressed",!!on[g[0]]);$("span",b).textContent=on[g[0]]?"Sealed":"Tap to seal"});
  note("gaps","Gaps to seal",G.filter(function(g){return on[g[0]]}).map(function(g){return g[1]}).join(", "),function(){on={};gaps()})};
 $$("[data-g]").forEach(function(b){b.addEventListener("click",function(){on[b.dataset.g]=!on[b.dataset.g];gaps()})})}
/* printed: ideas */
var id=$(".ideas");
if(id){var ideas=function(){note("print","Print ideas",$$("input:checked",id).map(function(i){return i.value}).join(", "),function(){$$("input",id).forEach(function(i){i.checked=false});ideas()})};id.addEventListener("change",ideas);ideas()}
/* roller: which door */
var pk=$$(".pickd");
if(pk.length){var high=$('[data-q="high"]',form),kind="";
 var door=function(){pk.forEach(function(p){p.setAttribute("aria-pressed",p.dataset.d===kind);p.textContent=p.dataset.d===kind?"This is my door":"Mine looks like this"});
  var sec=kind==="Sectional door";$(".sectip").hidden=!sec;high.hidden=!sec;if(!sec)$$("input",high).forEach(function(i){i.checked=false});
  form.elements.message.closest("label").firstChild.data="What is your "+(sec?"garage":"roller")+" door like? ";chip("Roller door",!sec);chip("Insulation panels",sec);note("door","Door type",kind,function(){kind="";door()})};
 pk.forEach(function(p){p.addEventListener("click",function(){kind=kind===p.dataset.d?"":p.dataset.d;door()})});high.hidden=true}
/* the drawn door: DIY counter and contact page */
var dd=$(".dd");
if(dd){var face=$(".face",dd),num=$(".num",dd),acr=$(".acr"),used=false,again=false;
 var draw=function(){var s=val("size"),h=val("high"),a=acr&&$("input:checked",acr);
  if(acr){$$("input",acr).forEach(function(i){i.disabled=s==="Single"?+i.value>3:s==="Double"?+i.value<4:false});if(a&&a.disabled){a.checked=false;if(used){a=null;used=false;again=true}else{a=$('input[value="'+(s==="Single"?2:4)+'"]',acr);a.checked=true}}}
  var c=a?+a.value:s==="Single"?2:4,r=h==="5"?5:4,n=c*r;
  $$("i",face).forEach(function(x){x.remove()});for(var k=0;k<n;k++)face.insertBefore(d.createElement("i"),face.firstChild);num.textContent="";for(k=r;k;k--){var b=d.createElement("b");b.textContent=k;num.appendChild(b)}
  dd.style.setProperty("--c",c);dd.style.setProperty("--r",r);dd.style.setProperty("--a",c<4&&(s==="Single"||a)?1.3:2.15);dd.style.setProperty("--w",c<4?.68:1);
  if(!acr)return;$(".sum b").textContent=again?"":n;$(".sum span").textContent=again?"That count does not fit a "+s.toLowerCase()+" door. Please count across again.":"spaces: "+c+" across, "+r+" high";
  var known=a&&(h==="4"||h==="5");note("count","Panel count",used&&a?c+" across, "+(known?r+" high, "+n+" spaces":"rows not sure yet"):"",function(){used=again=false;$$("input",acr).forEach(function(i){i.checked=false});draw()})};
 d.addEventListener("change",function(e){if(!e.target.closest('[data-q],.acr'))return;if(e.target.closest(".acr")){used=true;again=false}draw()});draw()}
/* cool garage: follow the sun */
var sl=$(".slide input");
if(sl){var sb=$(".sunbox"),cards=$$(".day4 article");
 var sun=function(){var h=+sl.value,p=(h-6)/14,cur=cards[0];cards.forEach(function(c){if(h>=+c.dataset.h-(c===cards[2]?3:c===cards[1]?2:1))cur=c});cards.forEach(function(c){c.classList.toggle("on",c===cur)});
  var t=(h>12?h-12:h)+(h<12?"am":"pm");$(".slide output").textContent=t;sl.setAttribute("aria-valuetext",t+", "+$(".when",cur).textContent.toLowerCase());
  sb.style.setProperty("--p",p);sb.style.setProperty("--heat",Math.max(0,Math.min(1,h<11?(h-6)*.04:h<16?.2+(h-11)*.2:1-(h-16)*.22)).toFixed(2));sb.style.setProperty("--day",h>18?1-(h-18)*.4:h<8?.6+(h-6)*.2:1)};
 sl.addEventListener("input",sun);sun()}
/* office: tick list */
var tk=$(".tick");
if(tk){var list=function(){var a=$$("input:checked",tk),o=a.filter(function(i){return i.dataset.chip}).length,n=a.length;$(".tally b").textContent=n;$(".tally span").textContent=(n===1?"job":"jobs")+" on your list. "+(o===1?"1 is ours.":(o||"None")+" are ours.")};
 tk.addEventListener("change",function(e){if(e.target.dataset.chip)chip(e.target.dataset.chip,e.target.checked);list()});
 wants.addEventListener("change",function(){$$("[data-chip]",tk).forEach(function(i){i.checked=want(i.dataset.chip).checked});list()});
 $$("[data-chip]",tk).forEach(function(i){i.checked=want(i.dataset.chip).checked});list()}
})();
