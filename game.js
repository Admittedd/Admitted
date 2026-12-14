(function(){
"use strict";
var CAP=15;
var CFG=window.ADMITTED||{};
var N={ct:"Contract & Tort",bu:"Business law & practice",dr:"Dispute resolution",ls:"Legal system",et:"Ethics",pr:"Property, land law & trusts",cr:"Crime & procedure",wi:"Wills & intestacy"};
var T={f1:["ct","bu","dr","ls","et"],f2:["pr","cr","wi"]};T.all=T.f1.concat(T.f2);
var P=[.75,.6];
var FREE=[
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
["wi","Sam and Jo lived together for 20 years but never married. Sam dies intestate. Does Jo inherit under the intestacy rules?",["Yes, after 20 years she counts as a spouse","Yes, but only half","Yes, as a common-law spouse","Yes, if they lived together for two years","No, unmarried partners do not inherit on intestacy"],4,"The intestacy rules do not protect cohabitants. Jo may be able to claim reasonable provision under the Inheritance (Provision for Family and Dependants) Act 1975."],
["ct", "A supplier’s standard terms say: ‘We exclude all liability for death or personal injury caused by our negligence.’ What is the effect of that term?", ["It is valid if the customer was given a copy.", "It is valid between two businesses.", "It is valid if the customer signed the terms.", "It is valid if it is reasonable.", "It is ineffective, because that liability cannot be excluded."], 4, "Liability for death or personal injury resulting from negligence cannot be excluded or restricted by a contract term or notice. Unfair Contract Terms Act 1977 s 2(1); Consumer Rights Act 2015 s 65."],
["bu", "A director of a private company has a personal interest in a proposed transaction with the company. What must the director do?", ["Resign from the board before the deal.", "Obtain the court’s approval.", "Declare the nature and extent of the interest to the other directors.", "Say nothing if the interest is small.", "Tell the shareholders within 14 days of the deal."], 2, "A director must declare the nature and extent of any interest in a proposed transaction or arrangement to the other directors. Companies Act 2006 s 177."],
["bu", "What majority of votes is needed to pass a special resolution of a company’s members?", ["A simple majority of 50% plus one.", "At least 60%.", "At least two-thirds.", "Unanimity.", "At least 75%."], 4, "A special resolution needs a majority of at least 75% of the votes cast. Companies Act 2006 s 283."],
["dr", "A defendant files an acknowledgment of service. How long do they then have to file a defence, counted from service of the particulars of claim?", ["7 days", "14 days", "21 days", "28 days", "56 days"], 3, "A defendant who files an acknowledgment of service has 28 days from service of the particulars of claim to file a defence. CPR 15.4."],
["dr", "Under the Practice Direction on pre-action conduct, which document does a claimant normally send first to set out the claim?", ["A claim form", "A Part 36 offer", "A letter of claim", "A directions questionnaire", "A witness statement"], 2, "The claimant writes to the defendant with concise details of the claim, and the defendant responds, before proceedings are issued. Practice Direction – Pre-Action Conduct and Protocols."],
["ls", "What does the term ‘ratio decidendi’ mean?", ["A judge’s passing remarks on the law.", "The facts of the case.", "The order the court made.", "A dissenting judgment.", "The legal reasoning necessary to reach the decision."], 4, "The ratio is the reasoning essential to the decision and is the part that binds later courts. Remarks that are not essential are obiter dicta."],
["ls", "A court finds that an Act of Parliament cannot be read compatibly with a Convention right. What can it do under the Human Rights Act 1998?", ["Strike the Act down.", "Refuse to apply the Act in that case.", "Repeal the offending section.", "Declare the Act incompatible, leaving it valid and in force.", "Order Parliament to amend the Act."], 3, "Courts can make a declaration of incompatibility, which does not affect the validity of the Act and leaves the response to Parliament. Human Rights Act 1998 s 4."],
["et", "You realise you have made a significant mistake that could give your client a claim against you. What must you do?", ["Wait to see whether the client notices.", "Tell only the SRA.", "Tell the client promptly, explain what happened and put it right where possible.", "Quietly fix it without telling the client.", "Tell the other side first."], 2, "You must tell the client promptly and give enough information for them to understand what has happened, and take steps to put it right where possible. SRA Code of Conduct for Solicitors (rules on service and competence)."],
["et", "Two clients ask your firm to act for them in a matter where their interests conflict. What is the general rule?", ["You may act if both clients agree verbally.", "You may act if you build an information barrier.", "You may act if you reduce your fees.", "You must not act, subject to limited exceptions with informed written consent and safeguards.", "You may always act if each client has a separate solicitor in the firm."], 3, "A solicitor must not act where there is a conflict, or a significant risk of one, unless a narrow exception applies, such as a substantial common interest or clients competing for the same objective, with informed consent in writing. SRA Code of Conduct for Solicitors, para 6.2."],
["pr", "Under the Land Registration Act 2002, which interest can bind a buyer of registered land even though it is not on the register?", ["Any promise made orally by the seller.", "Any interest more than ten years old.", "Any interest the buyer was told about by the seller’s agent.", "The interest of a person in actual occupation of the land.", "An interest held by the seller’s bank."], 3, "Some interests of a person in actual occupation override a registered disposition. Land Registration Act 2002 Sch 3 para 2; Williams & Glyn’s Bank v Boland [1981]."],
["pr", "Two joint tenants own a house. One serves written notice to sever the joint tenancy. What is the effect?", ["The joint tenancy continues unchanged.", "The other co-owner takes the whole house.", "They become tenants in common in equal shares.", "The house must be sold.", "The co-owner who served notice takes the whole house."], 2, "Severance turns a joint tenancy into a tenancy in common in equal shares and ends the right of survivorship. Law of Property Act 1925 s 36(2)."],
["cr", "How is dishonesty tested in theft since Ivey v Genting?", ["Whether ordinary decent people would see the conduct as dishonest, given the defendant’s actual knowledge or belief about the facts.", "Whether the defendant believed their conduct was dishonest.", "Whether the defendant meant to cause the owner loss.", "Whether the defendant was reckless about the owner’s rights.", "Whether the owner would have objected."], 0, "The court establishes the defendant’s actual state of knowledge or belief, then applies the standards of ordinary decent people. Ivey v Genting Casinos [2017]; confirmed for criminal cases in R v Barton and Booth [2020]."],
["cr", "Which defence can reduce murder to manslaughter where the defendant lost self-control because of a qualifying trigger?", ["Duress.", "Necessity.", "Self-defence.", "Loss of control.", "Consent."], 3, "Loss of control is a partial defence to murder. Coroners and Justice Act 2009 ss 54 and 55. Duress is not available as a defence to murder."],
["wi", "A will is witnessed by two people, and one of them is a beneficiary under it. What is the effect?", ["The whole will is void.", "The gift to the witness is halved.", "Nothing, as a beneficiary may witness and take.", "The gift to the witness fails but the will is otherwise valid.", "The will is valid only if a solicitor drafted it."], 3, "A beneficiary who witnesses the will, or whose spouse does, loses their gift unless the will is validly attested without their signature. Wills Act 1837 s 15; Wills Act 1968 s 1."],
["wi", "Joe makes a will and later marries Lena. The will was not made in contemplation of that marriage. What is the effect of the marriage?", ["It revokes the will.", "It has no effect on the will.", "Only gifts to Joe’s former partner fail.", "Lena takes half under the will.", "The will is suspended until Lena agrees."], 0, "Marriage or civil partnership revokes an existing will unless it was made in contemplation of it. Wills Act 1837 s 18."]
];
var MAS={"idle": "<svg class=\"g-mas\" viewBox=\"0 0 120 120\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"6\" y=\"6\" width=\"108\" height=\"108\" rx=\"30\" fill=\"#1B2A4A\" stroke=\"#3A4C73\" stroke-width=\"2\"/><g transform=\"rotate(-35 60 50)\"><rect x=\"56\" y=\"48\" width=\"9\" height=\"54\" rx=\"4\" fill=\"#EAD9B2\"/><rect x=\"34\" y=\"26\" width=\"52\" height=\"26\" rx=\"6\" fill=\"#C8962E\"/><rect x=\"28\" y=\"22\" width=\"10\" height=\"34\" rx=\"4\" fill=\"#FFFFFF\"/><rect x=\"82\" y=\"22\" width=\"10\" height=\"34\" rx=\"4\" fill=\"#FFFFFF\"/></g><rect x=\"28\" y=\"96\" width=\"64\" height=\"9\" rx=\"4\" fill=\"#FFFFFF\"/></svg>", "happy": "<svg class=\"g-mas\" viewBox=\"0 0 120 120\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"6\" y=\"6\" width=\"108\" height=\"108\" rx=\"30\" fill=\"#1B2A4A\" stroke=\"#3A4C73\" stroke-width=\"2\"/><g transform=\"rotate(-48 60 50)\"><rect x=\"56\" y=\"48\" width=\"9\" height=\"54\" rx=\"4\" fill=\"#EAD9B2\"/><rect x=\"34\" y=\"26\" width=\"52\" height=\"26\" rx=\"6\" fill=\"#C8962E\"/><rect x=\"28\" y=\"22\" width=\"10\" height=\"34\" rx=\"4\" fill=\"#FFFFFF\"/><rect x=\"82\" y=\"22\" width=\"10\" height=\"34\" rx=\"4\" fill=\"#FFFFFF\"/></g><rect x=\"28\" y=\"96\" width=\"64\" height=\"9\" rx=\"4\" fill=\"#FFFFFF\"/><path d=\"M96 24 v10 M91 29 h10\" stroke=\"#C8962E\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg>", "oops": "<svg class=\"g-mas\" viewBox=\"0 0 120 120\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"6\" y=\"6\" width=\"108\" height=\"108\" rx=\"30\" fill=\"#1B2A4A\" stroke=\"#3A4C73\" stroke-width=\"2\"/><g transform=\"rotate(-18 60 50)\"><rect x=\"56\" y=\"48\" width=\"9\" height=\"54\" rx=\"4\" fill=\"#EAD9B2\"/><rect x=\"34\" y=\"26\" width=\"52\" height=\"26\" rx=\"6\" fill=\"#C8962E\"/><rect x=\"28\" y=\"22\" width=\"10\" height=\"34\" rx=\"4\" fill=\"#FFFFFF\"/><rect x=\"82\" y=\"22\" width=\"10\" height=\"34\" rx=\"4\" fill=\"#FFFFFF\"/></g><rect x=\"28\" y=\"96\" width=\"64\" height=\"9\" rx=\"4\" fill=\"#FFFFFF\"/><path d=\"M30 96 l-8 -4 M90 96 l8 -4 M60 92 v-6\" stroke=\"#8FA0C2\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg>", "cheer": "<svg class=\"g-mas\" viewBox=\"0 0 120 120\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"6\" y=\"6\" width=\"108\" height=\"108\" rx=\"30\" fill=\"#1B2A4A\" stroke=\"#3A4C73\" stroke-width=\"2\"/><g transform=\"rotate(-55 60 50)\"><rect x=\"56\" y=\"48\" width=\"9\" height=\"54\" rx=\"4\" fill=\"#EAD9B2\"/><rect x=\"34\" y=\"26\" width=\"52\" height=\"26\" rx=\"6\" fill=\"#C8962E\"/><rect x=\"28\" y=\"22\" width=\"10\" height=\"34\" rx=\"4\" fill=\"#FFFFFF\"/><rect x=\"82\" y=\"22\" width=\"10\" height=\"34\" rx=\"4\" fill=\"#FFFFFF\"/></g><rect x=\"28\" y=\"96\" width=\"64\" height=\"9\" rx=\"4\" fill=\"#FFFFFF\"/><path d=\"M96 22 v12 M90 28 h12 M20 34 v8 M16 38 h8 M98 62 v6 M95 65 h6\" stroke=\"#C8962E\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg>"};
var Q=FREE.slice(),premium=0;
var LS=CFG.levelSize||5,lvl=1,LV=[],confirmReset=false;
function hid(t){var h=5381,i;for(i=0;i<t.length;i++)h=((h<<5)+h+t.charCodeAt(i))>>>0;return h.toString(36)}
function load(){try{var o=JSON.parse(localStorage.getItem("admitted-progress-v1"));if(o&&o.v==1&&o.c&&o.w&&o.s)return o}catch(e){}return{v:1,c:{},w:{},s:{}}}
var store=load();
function save(){try{localStorage.setItem("admitted-progress-v1",JSON.stringify(store))}catch(e){}}
function wonSet(l){return store.w[l]||(store.w[l]=[])}
function indexLevels(){var cnt={};LV=Q.map(function(x){cnt[x[0]]=(cnt[x[0]]||0);return Math.floor(cnt[x[0]]++/LS)+1})}
function hasLevel(l){return LV.some(function(x){return x==l})}
function hasIn(l,k){return Q.some(function(x,i){return x[0]==k&&LV[i]==l})}
function maxLevel(){return Math.max(5,LV.reduce(function(a,x){return Math.max(a,x)},1))}
function unlocked(l){
 if(!hasLevel(l))return false;
 if(l==1)return true;
 return T[track].every(function(k){return !hasIn(l-1,k)||wonSet(l-1).indexOf(k)>-1});
}
function rank(i){var c=store.c[hid(Q[i][1])];return !c?0:(c[2]?2:1)}
function order(ids){return shuf(ids).sort(function(a,b){return rank(a)-rank(b)})}
function totals(){var n=0,r=0;for(var k in store.s){n+=store.s[k][0];r+=store.s[k][1]}return{n:n,r:r}}
var SAY={
 start:["Pick a case file to begin.","Choose a case file. Win the case."],
 ask:["Stake what you are sure of.","Commit to an answer and to how sure you are."],
 right:["Spot on.","Well reasoned.","Correct."],
 wrong:["Not quite. Read the note.","Objection sustained. See why.","It will come back. Learn it now."],
 stack:["Case won! Verdict in your favour."],
 win:["Admitted! Congratulations, counsel."],
 lose:["Beaten to admission. Go again!"]
};
var root=document.getElementById("game");
if(!root)return;
var mode="solo",track="f1",st,muted=false,reduce=false,rep=false,umsg="";
try{muted=localStorage.getItem("admitted-muted")=="1"}catch(e){}
try{reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}

/* sound, made in the browser */
var AC=window.AudioContext||window.webkitAudioContext,ctx=null;
function audio(){
 if(muted||!AC)return null;
 try{if(!ctx)ctx=new AC();if(ctx.state==="suspended")ctx.resume()}catch(e){return null}
 return ctx;
}
function tone(f,at,dur,type,vol){
 var c=audio();if(!c)return;
 try{
  var t=c.currentTime+at,o=c.createOscillator(),g=c.createGain();
  o.type=type;o.frequency.setValueAtTime(f,t);
  g.gain.setValueAtTime(.0001,t);
  g.gain.exponentialRampToValueAtTime(vol,t+.02);
  g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+dur+.05);
 }catch(e){}
}
var sfx={
 tap:function(){tone(520,0,.06,"sine",.08)},
 right:function(){tone(660,0,.12,"triangle",.18);tone(880,.11,.22,"triangle",.18)},
 wrong:function(){tone(196,0,.2,"sawtooth",.1);tone(147,.16,.34,"sawtooth",.1)},
 stack:function(){[523,659,784,1047].forEach(function(f,i){tone(f,i*.1,.26,"triangle",.17)});tone(1319,.45,.5,"sine",.14)},
 win:function(){[523,659,784,1047,784,1047,1319].forEach(function(f,i){tone(f,i*.13,.34,"triangle",.19)});tone(1568,.95,.8,"sine",.15);tone(784,.95,.8,"sine",.1)},
 lose:function(){[392,349,330,262].forEach(function(f,i){tone(f,i*.22,.4,"triangle",.14)})}
};

/* helpers */
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
function rnd(a){return a[Math.floor(Math.random()*a.length)]}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function K(){return T[track].filter(function(k){return !st||st.need[k]===undefined||st.need[k]>0})}
function need(k){return st.need[k]}
function goal(){return K().reduce(function(a,k){return a+need(k)},0)}
function done(k){return st.cleared[k]>=need(k)}
function stampsWon(){return K().filter(done).length}
function clearedTotal(){return K().reduce(function(a,k){return a+Math.min(st.cleared[k],need(k))},0)}
function answered(){return T.all.reduce(function(a,k){return a+st.stats[k].n},0)}

function confetti(n){
 if(reduce)return;
 var box=document.createElement("div");box.className="g-conf";box.setAttribute("aria-hidden","true");
 var cols=["#C8962E","#ffffff","#4CB88A","#E87B7B","#6FA8E8"];
 for(var i=0;i<n;i++){
  var s=document.createElement("i");
  s.style.left=(Math.random()*100)+"%";
  s.style.background=cols[i%cols.length];
  s.style.animationDelay=(Math.random()*.4)+"s";
  s.style.animationDuration=(1.4+Math.random()*1.2)+"s";
  box.appendChild(s);
 }
 document.body.appendChild(box);
 setTimeout(function(){if(box.parentNode)box.parentNode.removeChild(box)},3200);
}

/* state: each stack is a queue, unseen cards first, missed cards return after a few more */
function init(){
 indexLevels();
 if(!unlocked(lvl))lvl=1;
 st={chips:5,cleared:{},need:{},qs:{},stats:{},b:[0,0],cur:null,qi:null,a:null,stake:1,over:null,mood:"idle",say:rnd(SAY.start),note:"",justDone:null};
 rep=false;
 T.all.forEach(function(k){
  var ids=[];Q.forEach(function(x,i){if(x[0]==k&&LV[i]==lvl)ids.push(i)});
  st.need[k]=Math.min(CAP,ids.length);st.qs[k]=order(ids);
  st.cleared[k]=(ids.length&&wonSet(lvl).indexOf(k)>-1)?st.need[k]:0;
  st.stats[k]={n:0,right:0,hiWrong:0,loRight:0,stake:0};
 });
}
function choose(k){
 st.cur=k;st.qi=st.qs[k][0];st.a=null;st.justDone=null;st.note="";
 st.stake=Math.min(st.stake,Math.max(1,Math.min(3,st.chips)));
 st.mood="idle";st.say=rnd(SAY.ask);
}
function ans(i){
 if(st.a!==null)return;
 var q=Q[st.qi],k=q[0],ok=i===q[3],s=st.stats[k];
 st.a=i;s.n++;s.stake+=st.stake;
 if(ok){st.chips+=st.stake;st.qs[k].shift();st.cleared[k]++;s.right++;if(st.stake==1)s.loRight++}
 else{st.chips=Math.max(0,st.chips-st.stake);var c=st.qs[k].shift();st.qs[k].splice(Math.min(3,st.qs[k].length),0,c);if(st.stake==3)s.hiWrong++}
 var key=hid(q[1]),cc=store.c[key]||(store.c[key]=[0,0,0]);cc[0]++;if(ok)cc[1]++;cc[2]=ok?1:0;
 var g=store.s[k]||(store.s[k]=[0,0,0,0]);g[0]++;if(ok)g[1]++;if(!ok&&st.stake==3)g[2]++;if(ok&&st.stake==1)g[3]++;
 if(done(k)&&wonSet(lvl).indexOf(k)<0)wonSet(lvl).push(k);
 save();
 if(mode=="bots")P.forEach(function(p,j){if(Math.random()<p)st.b[j]++});
 if(ok&&st.stake==3)st.note="Confident and correct. That is secure knowledge.";
 else if(ok&&st.stake==1)st.note="You knew more than you thought. Trust yourself here.";
 else if(!ok&&st.stake==3)st.note="Sure but wrong. Revise this topic first.";
 else if(!ok&&st.stake==1)st.note="You staked low, so you sensed it was shaky. Good instinct.";
 else st.note="";
 if(K().every(done))st.over="win";
 else if(st.b.some(function(x){return x>=goal()}))st.over="lose";
 if(st.over=="win"){st.mood="cheer";st.say=rnd(SAY.win);st.justDone=done(k)?k:null;sfx.win();confetti(70)}
 else if(st.over=="lose"){st.mood="oops";st.say=rnd(SAY.lose);sfx.lose()}
 else if(ok&&done(k)){st.justDone=k;st.mood="cheer";st.say=rnd(SAY.stack);sfx.stack();confetti(36)}
 else if(ok){st.mood="happy";st.say=rnd(SAY.right);sfx.right()}
 else{st.mood="oops";st.say=rnd(SAY.wrong);sfx.wrong()}
}

/* premium cards: fetched from the unlock server with a code, never stored in this site */
function deviceId(){
 var d="";try{d=localStorage.getItem("admitted-device")||""}catch(e){}
 if(!d){d=Math.random().toString(36).slice(2)+Date.now().toString(36);try{localStorage.setItem("admitted-device",d)}catch(e){}}
 return d;
}
function valid(c){return c&&c.length==5&&typeof c[0]=="string"&&N[c[0]]&&typeof c[1]=="string"&&c[2]&&c[2].length==5&&typeof c[3]=="number"&&c[3]>=0&&c[3]<5&&typeof c[4]=="string"}
function unlock(code,quiet){
 if(!CFG.premiumApi){return}
 umsg=quiet?"":"Checking your code…";if(!quiet)render();
 return fetch(CFG.premiumApi.replace(/\/$/,"")+"/cards",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:code,device:deviceId()})})
 .then(function(r){return r.json().then(function(j){return{ok:r.ok,j:j}})})
 .then(function(x){
  if(!x.ok||!x.j.cards){umsg=(x.j&&x.j.error)||"That code was not recognised.";if(quiet){try{localStorage.removeItem("admitted-code")}catch(e){}}render();return}
  var extra=x.j.cards.filter(valid);
  Q=FREE.concat(extra);premium=extra.length;
  try{localStorage.setItem("admitted-code",code)}catch(e){}
  umsg="Unlocked. "+Q.length+" cards in your case files.";init();render();
 })
 .catch(function(){umsg="Could not reach the unlock service. Try again shortly.";render()});
}

/* views */
function seg(attr,list,cur,label){
 return '<div class="g-grp"><span class="g-lbl">'+label+'</span><div class="g-seg" role="group" aria-label="'+label+'">'+list.map(function(x){return '<button class="g-btn" data-'+attr+'="'+x[0]+'" aria-pressed="'+(cur==x[0])+'">'+x[1]+'</button>'}).join("")+'</div></div>';
}
function tile(k){
 var c=Math.min(st.cleared[k],need(k)),d=done(k),pc=Math.round(c/need(k)*100);
 return '<button class="g-tile'+(d?' is-done':'')+'" data-k="'+k+'"'+(d?' disabled':'')+'><span class="g-tn">'+esc(N[k])+'</span><span class="g-tp" aria-hidden="true"><i style="width:'+pc+'%"></i></span><span class="g-tc">'+(d?'Case won':c+' / '+need(k))+'</span></button>';
}
function levelRow(){
 var mx=maxLevel(),b='',l;
 for(l=1;l<=mx;l++){
  var ok=unlocked(l),has=hasLevel(l),ids=[];
  Q.forEach(function(x,i){if(LV[i]==l&&T[track].indexOf(x[0])>-1)ids.push(i)});
  var got=ids.filter(function(i){var c=store.c[hid(Q[i][1])];return c&&c[2]}).length;
  var ks=T[track].filter(function(k){return hasIn(l,k)}),cw=ks.filter(function(k){return wonSet(l).indexOf(k)>-1}).length;
  var pc=ids.length?Math.round(got/ids.length*100):0;
  var lab=!has?(premium?'Coming soon':'Premium'):(!ok?'Locked':cw+' / '+ks.length+' cases');
  b+='<button class="g-lvl'+(cw&&cw==ks.length?' is-done':'')+'" data-lv="'+l+'" aria-pressed="'+(lvl==l)+'"'+(ok?'':' disabled')+'><span class="g-lvn">Level '+l+'</span><span class="g-tp" aria-hidden="true"><i style="width:'+pc+'%"></i></span><span class="g-lvc">'+lab+'</span></button>';
 }
 var nx=lvl+1,msg='';
 if(nx<=mx&&!unlocked(nx))msg=hasLevel(nx)?'Win every case in Level '+lvl+' ('+({f1:"FLK1",f2:"FLK2",all:"FLK1 and FLK2"})[track]+') to unlock Level '+nx+'.':(premium?'Level '+nx+' is coming soon.':'Level '+nx+' arrives with Premium.');
 return '<div class="g-levels" role="group" aria-label="Level">'+b+'</div>'+(msg?'<p class="g-lock">'+msg+'</p>':'');
}
function boardView(){
 var h='<div class="g-setup">'+seg("m",[["solo","Solo"],["bots","Vs computers"]],mode,"Mode")+seg("t",[["f1","FLK1"],["f2","FLK2"],["all","Both"]],track,"Exam part")+'</div>';
 if(mode=="bots"){
  var rows=[["You",clearedTotal()],["Computer 1",Math.min(st.b[0],goal())],["Computer 2",Math.min(st.b[1],goal())]];
  h+='<div class="g-race" aria-label="Race progress">'+rows.map(function(r){return '<div><span>'+r[0]+'</span><span class="g-tp"><i style="width:'+Math.round(r[1]/goal()*100)+'%"></i></span><small>'+r[1]+'/'+goal()+'</small></div>'}).join("")+'</div>';
 }
 h+=levelRow();
 h+='<h2 class="g-h" id="bh" tabindex="-1">Choose a case file</h2>';
 if(K().length&&K().every(done)){
  var nx=unlocked(lvl+1);
  h+='<div class="g-fb good g-lvdone"><b>Level '+lvl+' complete.</b> '+(nx?'Level '+(lvl+1)+' is open.':(hasLevel(lvl+1)?'':'More levels are coming soon.'))+'<p class="g-actions">'+(nx?'<button class="g-go" data-lv="'+(lvl+1)+'">Go to Level '+(lvl+1)+'</button>':'')+'<button class="g-link" data-act="replay">Replay level '+lvl+'</button></p></div>';
 }
 [["f1","FLK1"],["f2","FLK2"]].forEach(function(p){
  var ks=K().filter(function(k){return T[p[0]].indexOf(k)>-1});
  if(ks.length)h+='<h3 class="g-part">'+p[1]+'</h3><div class="g-list">'+ks.map(tile).join("")+'</div>';
 });
 h+='<p class="g-foot">Win a case by answering every card in its file correctly (up to '+CAP+' per level). Missed cards come back.'+(answered()?' <button class="g-link" data-act="rep">Confidence report</button>':'')+'</p>';
 var tt=totals();
 if(tt.n)h+='<p class="g-foot g-saved">Saved on this device: '+tt.n+' answered, '+Math.round(tt.r/tt.n*100)+'% correct. <button class="g-link" data-act="reset">'+(confirmReset?'Click again to erase it':'Reset progress')+'</button></p>';
 if(CFG.premiumApi){
  h+='<form class="g-unlock" id="uf"><label for="ucode">'+(premium?'Premium unlocked':'Have a premium code?')+'</label>'+(premium?'':'<span><input id="ucode" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD-EFGH-JKLM"><button class="g-btn" type="submit">Unlock</button></span>')+'<small id="umsg" role="status">'+esc(umsg)+'</small></form>';
 }
 return h;
}
function cardView(){
 var q=Q[st.qi],k=q[0],d=st.a!==null,ok=d&&st.a==q[3];
 var h='<div class="g-card"><div class="g-ctop"><button class="g-link" data-act="back">‹ Cases</button><span>'+esc(N[k])+' · '+Math.min(st.cleared[k],need(k))+' / '+need(k)+'</span></div>';
 h+='<p class="g-q" id="qq" tabindex="-1">'+q[1]+'</p>';
 if(!d){
  var lab=["Guessing","Fairly sure","Certain"];
  h+='<div class="g-stake"><span class="g-lbl">How sure are you?</span><div class="g-seg" role="group" aria-label="Stake">'+[1,2,3].map(function(n){
   return '<button class="g-btn" data-s="'+n+'" aria-pressed="'+(st.stake==n)+'"'+(n>Math.max(1,st.chips)?' disabled':'')+'>'+n+' · '+lab[n-1]+'</button>';
  }).join("")+'</div></div>';
 }
 h+='<div class="g-opts">'+q[2].map(function(o,i){
  var r=d&&i==q[3],w=d&&i==st.a&&i!=q[3];
  return '<button class="g-opt'+(r?' r':'')+(w?' w':'')+(d&&!r&&!w?' dim':'')+'" data-o="'+i+'"'+(d?' disabled':'')+'><b>'+"ABCDE"[i]+'</b><span>'+o+(r?' ✓':'')+(w?' ✗':'')+'</span></button>';
 }).join("")+'</div>';
 if(d){
  h+='<div class="g-fb '+(ok?'good':'bad')+'" id="fb" tabindex="-1" role="status"><b>'+(ok?'Correct, +':'Not quite, −')+st.stake+' chip'+(st.stake>1?'s':'')+'.</b> '+q[4]+(st.note?'<p class="g-note">'+st.note+'</p>':'')+(st.justDone?'<p class="g-stampmsg">Verdict: case won, '+esc(N[st.justDone])+'</p>':'')+'</div><div class="g-actions">';
  if(st.over)h+='<button class="g-go" data-act="next">See result</button>';
  else if(st.justDone)h+='<button class="g-go" data-act="back">Choose next case</button>';
  else h+='<button class="g-go" data-act="same">Next card</button>';
  h+='</div>';
 }
 return h+'</div>';
}
function reportHTML(){
 var rows=T.all.filter(function(k){return st.stats[k].n>0}).sort(function(a,b){return st.stats[b].hiWrong-st.stats[a].hiWrong||(st.stats[a].right/st.stats[a].n)-(st.stats[b].right/st.stats[b].n)});
 if(!rows.length)return '<p class="g-sub">Answer a few cards and your report will appear here.</p>';
 var over=rows.filter(function(k){return st.stats[k].hiWrong>0}),under=rows.filter(function(k){return st.stats[k].loRight>0&&st.stats[k].hiWrong==0});
 var h='<div class="g-rep"><h3>Confidence report</h3>';
 h+='<p class="g-sub">'+(over.length?'<b>Revise first:</b> '+over.map(function(k){return esc(N[k])+' ('+st.stats[k].hiWrong+')'}).join(', ')+'. You staked 3 chips and were wrong.':'You never staked 3 chips on a wrong answer. Your confidence matched what you knew.')+(under.length?' <b>You know more than you think:</b> '+under.map(function(k){return esc(N[k])}).join(', ')+'.':'')+'</p>';
 h+=rows.map(function(k){
  var s=st.stats[k],pc=Math.round(s.right/s.n*100);
  return '<div class="g-rr"><div class="g-rh"><b>'+esc(N[k])+'</b><span>'+s.right+'/'+s.n+' correct · avg stake '+(s.stake/s.n).toFixed(1)+'</span></div><span class="g-tp" aria-hidden="true"><i style="width:'+pc+'%"></i></span><div class="g-tags">'+(s.hiWrong?'<em class="bad">'+s.hiWrong+' sure but wrong</em>':'')+(s.loRight?'<em class="ok">'+s.loRight+' unsure but right</em>':'')+(!s.hiWrong&&!s.loRight?'<em>No flags</em>':'')+'</div></div>';
 }).join("")+'</div>';
 return h;
}
function endView(){
 var w=st.over=="win";
 return '<div class="g-end"><h2 id="end" tabindex="-1">'+(w?'Admitted!':'Beaten to admission')+'</h2><p class="g-sub">'+(w?'You won every case and finished with '+st.chips+' chip'+(st.chips==1?'':'s')+'.':'A computer player finished first. You won '+stampsWon()+' of '+K().length+' cases.')+'</p>'+reportHTML()+'<div class="g-actions">'+(w&&unlocked(lvl+1)?'<button class="g-go" data-lv="'+(lvl+1)+'">Go to Level '+(lvl+1)+'</button><button class="g-link" data-act="again">Replay level '+lvl+'</button>':'<button class="g-go" data-act="again">'+(w?'Replay level '+lvl:'Play again')+'</button>')+'</div></div>';
}
function render(){
 var h='<div class="g-top"><div class="g-who g-'+st.mood+'">'+MAS[st.mood]+'</div><p class="g-say">'+esc(st.say)+'</p><div class="g-hud"><span><b>'+st.chips+'</b> chip'+(st.chips==1?'':'s')+'</span><span>Level <b>'+lvl+'</b></span><span><b>'+stampsWon()+'/'+K().length+'</b> cases won</span><button class="g-link" data-act="snd" aria-pressed="'+(!muted)+'">Sound '+(muted?'off':'on')+'</button></div></div>';
 h+='<div class="g-main">';
 if(rep)h+='<div class="g-card"><div class="g-ctop"><button class="g-link" id="rb" data-act="repback">‹ Cases</button></div>'+reportHTML()+'</div>';
 else if(st.over&&st.cur===null)h+=endView();
 else if(st.cur!==null)h+=cardView();
 else h+=boardView();
 root.innerHTML=h+'</div>';
}
function focusOn(sel){
 var el=sel?root.querySelector(sel):null;
 if(el)el.focus({preventScroll:true});
}

root.addEventListener("click",function(e){
 var t=e.target.closest("button");if(!t||t.disabled)return;
 var d=t.dataset,f=null;
 if(t.closest("form"))return;
 if(!d.act||d.act!="reset")confirmReset=false;
 if(d.m){mode=d.m;init();sfx.tap();f='[data-m="'+d.m+'"]'}
 else if(d.t){track=d.t;init();sfx.tap();f='[data-t="'+d.t+'"]'}
 else if(d.k){sfx.tap();choose(d.k);f="#qq"}
 else if(d.s){st.stake=+d.s;sfx.tap();f='[data-s="'+d.s+'"]'}
 else if(d.o!==undefined){ans(+d.o);f="#fb"}
 else if(d.act=="same"){var k=Q[st.qi][0];st.qi=st.qs[k][0];st.a=null;st.note="";st.justDone=null;st.mood="idle";st.say=rnd(SAY.ask);sfx.tap();f="#qq"}
 else if(d.act=="back"){st.cur=null;st.a=null;st.note="";st.justDone=null;st.mood="idle";st.say=rnd(SAY.start);sfx.tap();f="#bh"}
 else if(d.act=="next"){st.cur=null;f="#end"}
 else if(d.lv){lvl=+d.lv;confirmReset=false;init();sfx.tap();f='[data-lv="'+d.lv+'"]'}
 else if(d.act=="again"){if(st.over=="win")store.w[lvl]=wonSet(lvl).filter(function(x){return T[track].indexOf(x)<0});save();init();sfx.tap();f="#bh"}
 else if(d.act=="replay"){store.w[lvl]=wonSet(lvl).filter(function(x){return T[track].indexOf(x)<0});save();init();sfx.tap();f="#bh"}
 else if(d.act=="reset"){if(!confirmReset){confirmReset=true;f='[data-act="reset"]'}else{confirmReset=false;store={v:1,c:{},w:{},s:{}};save();lvl=1;init();f="#bh"}sfx.tap()}
 else if(d.act=="rep"){rep=true;sfx.tap();f="#rb"}
 else if(d.act=="repback"){rep=false;sfx.tap();f="#bh"}
 else if(d.act=="snd"){muted=!muted;try{localStorage.setItem("admitted-muted",muted?"1":"0")}catch(err){}sfx.tap();f='[data-act="snd"]'}
 else return;
 render();focusOn(f);
});
root.addEventListener("submit",function(e){
 if(e.target.id!="uf")return;
 e.preventDefault();
 var i=document.getElementById("ucode"),c=i?i.value.trim().toUpperCase():"";
 if(!c){umsg="Enter your code first.";render();return}
 unlock(c,false);
});

init();render();
try{var saved=localStorage.getItem("admitted-code");if(saved&&CFG.premiumApi)unlock(saved,true)}catch(e){}
})();
