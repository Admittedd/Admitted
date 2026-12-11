(function(){
var box=document.getElementById("hc");if(!box)return;
var OPTS=["Yes, formed on posting","No, the revocation came first","Yes, formed on receipt","No, the offer lapsed when she posted","Yes, but only with written consent to postal acceptance"];
var RIGHT=0,WHY="Under the postal rule, acceptance takes effect when the letter is posted, so the contract was formed before the revocation reached Ana. Adams v Lindsell (1818); Henthorn v Fraser [1892].";
var stake=1,done=false,o=document.getElementById("ho"),f=document.getElementById("hf"),n=document.getElementById("hn"),sb=document.querySelectorAll("#hs .g-btn");
function draw(pick){
 o.innerHTML=OPTS.map(function(t,i){
  var r=pick!==null&&i==RIGHT,w=pick!==null&&i==pick&&i!=RIGHT;
  return '<button type="button" class="g-opt'+(r?' r':'')+(w?' w':'')+(pick!==null&&!r&&!w?' dim':'')+'" data-o="'+i+'"'+(pick!==null?' disabled':'')+'><b>'+"ABCDE"[i]+'</b><span>'+t+(r?' ✓':'')+(w?' ✗':'')+'</span></button>';
 }).join("");
}
function note(ok){
 if(ok&&stake==3)return "Confident and correct. That is secure knowledge.";
 if(ok&&stake==1)return "You knew more than you thought. Trust yourself here.";
 if(!ok&&stake==3)return "Sure but wrong. In the full game this goes in your report as a topic to revise first.";
 if(!ok&&stake==1)return "You staked low, so you sensed it was shaky. Good instinct.";
 return "";
}
function pick(i){
 if(done)return;done=true;var ok=i==RIGHT;draw(i);
 f.hidden=false;f.className="g-fb "+(ok?"good":"bad");
 f.innerHTML="<b>"+(ok?"Correct, +":"Not quite, −")+stake+" chip"+(stake>1?"s":"")+".</b> "+WHY+(note(ok)?'<p class="g-note">'+note(ok)+"</p>":"")+'<p class="hc-actions"><a class="cta" href="play.html">Play the full game</a><button type="button" class="g-link" id="hr">Try again</button></p>';
 n.hidden=true;for(var k=0;k<sb.length;k++)sb[k].disabled=true;f.focus({preventScroll:true});
}
function reset(){done=false;f.hidden=true;f.innerHTML="";n.hidden=false;for(var k=0;k<sb.length;k++)sb[k].disabled=false;draw(null);var b=o.querySelector("button");if(b)b.focus({preventScroll:true})}
box.addEventListener("click",function(e){
 var t=e.target.closest("button");if(!t||t.disabled)return;
 if(t.dataset.s){stake=+t.dataset.s;for(var k=0;k<sb.length;k++)sb[k].setAttribute("aria-pressed",sb[k]===t)}
 else if(t.dataset.o!==undefined)pick(+t.dataset.o);
 else if(t.id=="hr")reset();
});
draw(null);
})();
