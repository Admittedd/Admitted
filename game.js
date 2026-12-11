(function(){
var N={ct:"Contract & Tort",bu:"Business law & practice",dr:"Dispute resolution",ls:"Legal system",et:"Ethics",pr:"Property, land law & trusts",cr:"Crime & procedure",wi:"Wills & intestacy"};
var T={f1:["ct","bu","dr","ls","et"],f2:["pr","cr","wi"]};T.all=T.f1.concat(T.f2);
var P=[.6,.5];
var Q=[
["ct","Ana posts her acceptance on Monday. Before it arrives, the offeror’s revocation reaches her by phone. The letter arrives Wednesday. Is there a contract?",["Yes, formed on posting.","No, the revocation came first.","Yes, formed on receipt.","No, the offer lapsed when she posted.","Yes, but only if the offeror agreed in writing to postal acceptance."],0,"Under the postal rule, acceptance takes effect when the letter is posted, so the contract was formed before the revocation reached Ana. Adams v Lindsell (1818); Henthorn v Fraser [1892]."],
["ct","Lee paints Mo’s fence without being asked. Afterwards Mo promises to pay him £100. Can Lee enforce the promise as a contract?",["Yes, Mo benefited from the work.","No, the work was past consideration.","Yes, any later promise binds.","Yes, because Lee relied on the promise.","No, because contracts for services must be in writing."],1,"Consideration must not be past. The work was done before the promise and without a request, so it cannot support it. Re McArdle [1951]; Roscorla v Thomas (1842)."],
["ct","A doctor negligently sends a patient home without examining him. The patient dies of poisoning that would have killed him even with proper treatment. Is the hospital liable for the death?",["Yes, the doctor breached a duty.","Yes, the harm was foreseeable.","No, the breach did not cause the death.","No, because the patient consented to the risk.","Yes, because the doctor failed to examine him."],2,"The ‘but for’ test fails: the patient would have died anyway, so factual causation is not shown. Barnett v Kensington and Chelsea HMC [1969]."],
["ct","A company negligently spills oil into a harbour. An unforeseeable fire later ignites it and burns a wharf. Can the wharf owner recover for the fire damage?",["Yes, the spill caused the damage.","Yes, the company breached its duty.","Yes, all loss caused by a breach is recoverable.","No, that type of damage was too remote.","No, because the fire started on the wharf owner’s land."],3,"Damage is recoverable only if it is of a kind that was reasonably foreseeable. Overseas Tankship v Morts Dock (The Wagon Mound (No 1)) [1961]."],
["bu","Two founders want to incorporate a company. Which set of documents is needed to register it at Companies House?",["Articles of association only","A prospectus approved by the FCA","A partnership agreement signed by both founders","An application with a memorandum, statement of capital and shareholdings, officer details and a statement of compliance","A statement of compliance only"],3,"Registration requires the documents listed in s 9 of the Companies Act 2006, including the memorandum, the application and the statement of compliance."],
["bu","A sole shareholder-director’s company owes a supplier £50,000 and cannot pay. Are his personal assets generally at risk?",["Yes, because he owns all the shares","Yes, because he is the only director","Yes, because the debts are really his","No, the company is a separate legal person with limited liability","No, because only the company’s auditors can be sued"],3,"A company is a legal person separate from its members. Salomon v A Salomon & Co Ltd [1897]. Only narrow exceptions let courts look behind the veil."],
["bu","Two people carry on a business in England as a general partnership. How far are the partners liable for the firm’s debts?",["Limited to the capital they put in","Limited to the profits they have drawn","Unlimited personal liability","None, because a partnership is a separate legal person","Limited to their share of the firm’s assets"],2,"A general partnership has no separate legal personality in English law, and partners are personally liable. Partnership Act 1890 ss 9 to 12."],
["dr","A straightforward civil claim for £15,000 is expected to take one day at trial. Which track is it normally allocated to?",["Small claims track","Fast track","Intermediate track","Multi-track","Commercial Court"],1,"The fast track is for claims between £10,000 and £25,000 where trial is expected to last no more than a day. CPR Part 26."],
["dr","A claimant’s simple contract claim arose from a breach on 1 March 2021. How long does she normally have to issue proceedings?",["1 year","2 years","3 years","6 years","12 years"],3,"The usual limitation period for simple contract claims is six years from breach. Limitation Act 1980 s 5."],
["dr","Which formal settlement offer under the CPR can protect a party on costs if the other side fails to beat it at trial?",["A Calderbank offer","A Beddoe application","A statement of truth","A Tomlin order","A Part 36 offer"],4,"Part 36 offers carry set costs consequences. A Tomlin order records a settlement, and a Calderbank offer works outside the CPR."],
["ls","Which court sits at the top of the courts of England and Wales for civil appeals?",["High Court","Court of Appeal","House of Lords","Supreme Court","Privy Council"],3,"The Supreme Court replaced the House of Lords as the final court of appeal in 2009."],
["ls","Which courts’ decisions bind the High Court?",["Only the Supreme Court","Only the Court of Appeal","The Court of Appeal and the Supreme Court","The county court","The magistrates’ court"],2,"Higher courts bind lower ones, so the High Court follows the Court of Appeal and the Supreme Court."],
["ls","Which statement best describes parliamentary sovereignty?",["Judges may strike down Acts they think unjust","Parliament is bound by earlier Parliaments","The monarch may refuse assent at will","Devolved legislatures outrank Westminster","Parliament can make or unmake any law"],4,"This is Dicey’s classic statement. Courts can declare incompatibility under the Human Rights Act 1998, but cannot strike Acts down."],
["et","A client tells you they lied in a witness statement already filed at court. What must you do?",["Say nothing, to protect confidentiality","Tell the other side straight away","Ask the client to correct it, and stop acting if they refuse","Continue and rely only on the true parts","Report them to the police at once"],2,"You must not mislead the court. Your duty to the court overrides your duty to the client. SRA Code of Conduct for Solicitors, para 1.4."],
["et","What is the offence of telling a client you have reported your suspicion of money laundering, if it is likely to prejudice an investigation?",["Tipping off","Misprision of felony","Contempt of court","Fraud by abuse of position","Failure to disclose"],0,"Tipping off is an offence under s 333A of the Proceeds of Crime Act 2002."],
["et","Where must a firm hold money it receives on behalf of clients?",["The firm’s business account","The solicitor’s personal account","Any interest-paying account","An office account","A client account"],4,"Client money must be kept separate from the firm’s own money, in a client account, under the SRA Accounts Rules."],
["pr","Sam and Priya shake hands on the sale of a house. Nothing is written down. Is there an enforceable contract?",["Yes, if a deposit is promised.","Yes, a handshake binds.","Yes, if the buyer moves in.","No, it must be in writing and signed by both.","No, it must be registered at the Land Registry first."],3,"A contract for the sale of land must be in writing, contain all the agreed terms and be signed by or for each party. Law of Property (Miscellaneous Provisions) Act 1989 s 2."],
["pr","Which of these is capable of existing as a legal estate in land?",["A life interest","A fee tail","A fee simple determinable","A joint tenancy","A fee simple absolute in possession"],4,"Since 1925 only two estates can be legal: the fee simple absolute in possession and the term of years absolute. Law of Property Act 1925 s 1(1)."],
["pr","A landlord refuses to renew a lease held by a trustee for an infant beneficiary. The trustee takes a renewal in his own name. Who benefits?",["The trustee, as the landlord’s tenant.","The beneficiary, as the trustee holds it on trust.","The landlord, who may re-let it.","Nobody, the lease is void.","The trustee, if he pays a fair rent."],1,"A trustee must not profit from his position, even where the trust would otherwise have lost out. He holds the new lease on trust. Keech v Sandford (1726)."],
["cr","Dev punches Val, intending to cause her serious injury. She dies. What is the position on murder?",["Murder, as intent to cause GBH is enough.","Manslaughter only, as he did not intend to kill.","No homicide, as death was unintended.","Assault only, as death was too remote.","Murder only if he foresaw death as certain."],0,"The mens rea for murder is intent to kill or to cause grievous bodily harm. R v Vickers [1957]; R v Cunningham [1982]."],
["cr","Ola picks up an umbrella from a café stand, honestly believing it is hers. It belongs to another customer. Is she guilty of theft?",["Yes, it belongs to another.","Yes, she intended to keep it.","No, she was not dishonest.","Yes, mistake is never a defence to theft.","No, because she had paid for her coffee."],2,"Theft requires dishonesty. Someone who appropriates property believing it is their own is not dishonest. Theft Act 1968 ss 1 and 2(1)(a)."],
["cr","In which court does every criminal prosecution in England and Wales begin?",["The Crown Court","The Court of Appeal","The High Court","The magistrates’ court","The Supreme Court"],3,"All criminal cases start in the magistrates’ court. Indictable-only offences are then sent to the Crown Court. Crime and Disorder Act 1998 s 51."],
["wi","A will is signed by the testator in front of one witness, who also signs. Is it validly executed?",["Yes, one witness is enough.","No, two witnesses must be present together.","Yes, if the testator is over 18.","No, three witnesses are needed.","Yes, if the witness is a solicitor."],1,"The testator’s signature must be made or acknowledged in the presence of two or more witnesses present at the same time, who each attest. Wills Act 1837 s 9."],
["wi","Alex dies intestate, married, with no children. Who inherits under the intestacy rules?",["His spouse takes everything","His parents take everything","His spouse and parents share equally","His siblings take everything","The Crown takes everything"],0,"Where there are no children or other issue, the spouse or civil partner takes the whole estate. Administration of Estates Act 1925, as amended."],
["wi","Sam and Jo lived together for 20 years but never married. Sam dies intestate. Does Jo inherit under the intestacy rules?",["Yes, after 20 years she counts as a spouse","Yes, but only half","Yes, as a common-law spouse","Yes, if they lived together for two years","No, unmarried partners do not inherit on intestacy"],4,"The intestacy rules do not protect cohabitants. Jo may be able to claim reasonable provision under the Inheritance (Provision for Family and Dependants) Act 1975."]
];
var g=document.getElementById("game"),st,mode="solo",track="f1";
function K(){return T[track]}
function goal(){return K().length*2}
function init(){st={chips:5,w:{},b:[0,0],used:{},q:null,a:null,stake:1,over:null};T.all.forEach(function(k){st.w[k]=0})}
function stamped(k){return st.w[k]>=2}
function pick(k){
 var ids=[];Q.forEach(function(x,i){if(x[0]==k&&!st.used[i])ids.push(i)});
 if(!ids.length){Q.forEach(function(x,i){if(x[0]==k){delete st.used[i];ids.push(i)}})}
 var i=ids[Math.floor(Math.random()*ids.length)];
 st.used[i]=1;st.q=i;st.a=null;st.stake=Math.min(st.stake,Math.max(1,Math.min(3,st.chips)));
}
function ans(i){
 if(st.a!==null)return;
 var q=Q[st.q],ok=i===q[3];st.a=i;
 if(ok){st.chips+=st.stake;st.w[q[0]]++}else{st.chips=Math.max(0,st.chips-st.stake)}
 if(mode=="bots")P.forEach(function(p,j){if(Math.random()<p)st.b[j]++});
 if(K().every(stamped))st.over="win";else if(st.b.some(function(x){return x>=goal()}))st.over="lose";
}
function seg(attr,list,cur){return '<div class="seg">'+list.map(function(x){return '<button class="gb" data-'+attr+'="'+x[0]+'" aria-pressed="'+(cur==x[0])+'">'+x[1]+'</button>'}).join("")+'</div>'}
function render(){
 var h='<div class="bar">'+seg("m",[["solo","Solo"],["bots","Vs computers"]],mode)+seg("t",[["f1","FLK1"],["f2","FLK2"],["all","Both"]],track)+'<div><b>Chips:</b> '+st.chips+'</div></div>';
 h+='<div class="sts">'+K().map(function(k){return '<div class="st'+(stamped(k)?' d':'')+'">'+N[k]+'<br>'+(stamped(k)?'Stamp won ✓':st.w[k]+' of 2 correct')+'</div>'}).join("")+'</div>';
 if(mode=="bots")h+=["Computer 1","Computer 2"].map(function(n,j){return '<p class="bt">'+n+' <i style="width:'+Math.round(Math.min(st.b[j],goal())/goal()*140)+'px"></i> '+Math.min(st.b[j],goal())+' of '+goal()+'</p>'}).join("");
 if(st.q!==null){
  var q=Q[st.q],d=st.a!==null;
  h+='<p class="q" id="qq" tabindex="-1"><small class="bt">'+N[q[0]]+'</small><br>'+q[1]+'</p>';
  if(!d)h+='<p class="bt">Stake: '+[1,2,3].map(function(n){return '<button class="gb'+(st.stake==n?' on':'')+'" data-s="'+n+'"'+(n>Math.max(1,st.chips)?' disabled':'')+'>'+n+'</button>'}).join(" ")+' chips</p>';
  h+=q[2].map(function(o,i){var r=d&&i==q[3],w=d&&i==st.a&&i!=q[3];return '<button class="gb ob'+(r?' r':'')+(w?' w':'')+'" data-o="'+i+'"'+(d?' disabled':'')+'><b>'+"ABCDE"[i]+'</b><span>'+o+(r?' ✓':'')+(w?' ✗':'')+'</span></button>'}).join("");
  if(d)h+='<div class="fb" role="status"><b>'+(st.a==q[3]?'Correct, +':'Not quite, −')+st.stake+' chip'+(st.stake>1?'s':'')+'.</b> '+q[4]+'</div><button class="gb on" data-act="next">'+(st.over?'See result':'Next card')+'</button>';
 }else if(st.over){
  h+='<h3 class="q" id="qq" tabindex="-1">'+(st.over=="win"?'Admitted. You hold every stamp.':'Beaten to admission.')+'</h3><p>'+(st.over=="win"?'You finished with '+st.chips+' chips.':'A computer player collected its final stamp first. Try again.')+'</p><button class="gb on" data-act="again">Play again</button>';
 }else{
  h+='<p class="bt" id="qq" tabindex="-1">Choose a subject stack.</p><div class="picks">'+K().map(function(k){return '<button class="gb" data-k="'+k+'"'+(stamped(k)?' disabled':'')+'><b>'+N[k]+'</b><br><small>'+(T.f1.indexOf(k)>-1?'FLK1':'FLK2')+' · '+(stamped(k)?'Stamp won':st.w[k]+' of 2 correct')+'</small></button>'}).join("")+'</div>';
 }
 g.innerHTML=h;
}
g.addEventListener("click",function(e){
 var t=e.target.closest("button");if(!t)return;var d=t.dataset,f;
 if(d.m){mode=d.m;init()}
 else if(d.t){track=d.t;init()}
 else if(d.k)pick(d.k);
 else if(d.s)st.stake=+d.s;
 else if(d.o!==undefined)ans(+d.o);
 else if(d.act=="next")st.q=null;
 else if(d.act=="again")init();
 else return;
 render();
 if(d.s)f=g.querySelector('[data-s="'+d.s+'"]');
 else if(d.o!==undefined)f=g.querySelector('[data-act="next"]');
 else if(d.m)f=g.querySelector('[data-m="'+d.m+'"]');
 else if(d.t)f=g.querySelector('[data-t="'+d.t+'"]');
 else f=g.querySelector("#qq");
 if(f)f.focus({preventScroll:true});
});
init();render();
})();
