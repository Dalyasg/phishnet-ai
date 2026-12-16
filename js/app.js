/* PhishNet AI · Dalia Alotibi */
/* Labelled mini-corpus (1 = phishing, 0 = legitimate). Small but enough to demo the full ML pipeline. */
const DATA=[
[1,"Your account has been suspended verify your password now"],[1,"Urgent: confirm your bank details within 24 hours or lose access"],[1,"Congratulations you won a prize click here to claim your reward"],
[1,"Security alert unusual login detected verify your identity immediately"],[1,"Your package is on hold pay the customs fee via this link"],[1,"Update your payment information to avoid account closure"],
[1,"You have a refund pending submit your card number to receive it"],[1,"Final notice your mailbox is full login here to upgrade storage"],[1,"CEO request buy gift cards urgently and send me the codes"],
[1,"Your Apple ID was locked click the link to unlock"],[1,"Invoice overdue download the attached file and enable macros"],[1,"Dear customer your OTP is required to cancel the transaction"],
[1,"Limited time offer claim your free iPhone now"],[1,"Verify your Microsoft 365 account or it will be deleted today"],[1,"Your salary is on hold confirm your IBAN at this link"],
[1,"تم إيقاف حسابك يرجى تحديث بياناتك عبر الرابط فوراً"],[1,"مبروك ربحت جائزة قيمة اضغط هنا لاستلامها"],[1,"تنبيه أمني تم رصد دخول مشبوه أدخل كلمة المرور للتحقق"],
[1,"شحنتك متوقفة ادفع رسوم الجمارك عبر الرابط"],[1,"عاجل حدّث بيانات بطاقتك البنكية خلال ٢٤ ساعة"],[1,"أرسل رمز التحقق لإلغاء العملية المشبوهة"],
[1,"حسابك في أبشر معلّق اضغط الرابط لإعادة التفعيل"],[1,"لديك مبلغ مسترد أدخل رقم بطاقتك لاستلامه"],[1,"آخر إنذار صندوق بريدك ممتلئ سجّل الدخول للترقية"],
[0,"Team meeting moved to 10am tomorrow in room 204"],[0,"Please find attached the agenda for Thursday workshop"],[0,"Reminder the Networks lab report is due on Sunday"],
[0,"Thanks for attending today's session slides are on Moodle"],[0,"Your Moodle assignment submission has been received"],[0,"Lunch with the training team at 1pm"],
[0,"The schedule for next week is now available on the portal"],[0,"Can you review the draft curriculum before Monday"],[0,"Happy to confirm your enrolment in the Power BI course"],
[0,"The exam results will be announced next week"],[0,"Here are the notes from our quality committee meeting"],[0,"Library hours are extended during exam week"],
[0,"Please update the attendance sheet after each class"],[0,"Welcome to the AI skills program see you on Tuesday"],[0,"Project status report attached for your feedback"],
[0,"اجتماع القسم يوم الأحد الساعة العاشرة"],[0,"تم رفع شرائح المحاضرة على منصة مودل"],[0,"نذكركم بموعد تسليم تقرير المعمل يوم الخميس"],
[0,"شكراً لحضوركم ورشة الذكاء الاصطناعي اليوم"],[0,"جدول الأسبوع القادم متاح على البوابة"],[0,"تم تأكيد تسجيلك في دورة باور بي آي"],
[0,"مرفق محضر اجتماع لجنة الجودة للاطلاع"],[0,"الرجاء تحديث كشف الحضور بعد كل محاضرة"],[0,"نتائج الاختبار ستعلن الأسبوع القادم"]];
const STOP=new Set("the a an to your you of and or for in on at is be will this with our are has have من في على إلى عن تم يرجى هذا".split(" "));
const norm=s=>s.toLowerCase().replace(/[إأآا]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[ً-ْ]/g,"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));
function tokens(s){const w=norm(s).split(/[^a-z0-9؀-ۿ]+/).filter(x=>x&&!STOP.has(x));const out=[...w];for(let i=0;i<w.length-1;i++)out.push(w[i]+"_"+w[i+1]);return out}
class NB{fit(X,y){this.c=[{},{}];this.n=[0,0];this.d=[0,0];this.V=new Set();X.forEach((x,i)=>{this.d[y[i]]++;tokens(x).forEach(t=>{this.c[y[i]][t]=(this.c[y[i]][t]||0)+1;this.n[y[i]]++;this.V.add(t)})});return this}
 lw(t,k){return Math.log(((this.c[k][t]||0)+1)/(this.n[k]+this.V.size))}
 predict(x){const tk=tokens(x);let s=[0,1].map(k=>Math.log(this.d[k]/(this.d[0]+this.d[1]))+tk.reduce((a,t)=>a+(this.V.has(t)?this.lw(t,k):0),0));
  const p=1/(1+Math.exp(s[0]-s[1]));const contrib=tk.filter(t=>this.V.has(t)&&!t.includes("_")).map(t=>[t,this.lw(t,1)-this.lw(t,0)]);return{p,contrib}}
 top(n){return[...this.V].filter(t=>!t.includes("_")&&(this.c[1][t]||0)>=2).map(t=>[t,this.lw(t,1)-this.lw(t,0)]).sort((a,b)=>b[1]-a[1]).slice(0,n)}}
const $=id=>document.getElementById(id);let model;
function train(){const D=[...DATA];for(let i=D.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[D[i],D[j]]=[D[j],D[i]]}
 const cut=Math.floor(D.length*.75),tr=D.slice(0,cut),te=D.slice(cut);model=new NB().fit(tr.map(r=>r[1]),tr.map(r=>r[0]));
 let tp=0,tn=0,fp=0,fn=0;te.forEach(([y,x])=>{const p=model.predict(x).p>.5?1:0;if(p&&y)tp++;else if(!p&&!y)tn++;else if(p)fp++;else fn++});
 $("acc").textContent=Math.round((tp+tn)/te.length*100)+"%";$("pre").textContent=tp+fp?Math.round(tp/(tp+fp)*100)+"%":"–";$("rec").textContent=tp+fn?Math.round(tp/(tp+fn)*100)+"%":"–";
 model.cm=[tp,fn,fp,tn];model.final=new NB().fit(DATA.map(r=>r[1]),DATA.map(r=>r[0]));show();predict();}
function show(){const[tp,fn,fp,tn]=model.cm;$("cm").innerHTML=`<div class="h"></div><div class="h">${t("pp")}</div><div class="h">${t("ps")}</div><div class="h">${t("ap")}</div><div class="g">${tp}</div><div class="b">${fn}</div><div class="h">${t("as")}</div><div class="b">${fp}</div><div class="g">${tn}</div>`;
 $("top").innerHTML=model.final.top(14).map(([w,s])=>`<span class="tok" style="background:rgba(255,138,138,${Math.min(.5,.12+s/6)})">${w}</span>`).join("");}
function predict(){const v=$("msg").value.trim();if(!v){$("res").innerHTML="";return}const{p,contrib}=model.final.predict(v);
 const vd=p>.7?["vP","var(--bad)"]:p<.3?["vS","var(--ok)"]:["vU","var(--warn)"];
 const cs=contrib.sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).slice(0,10);
 $("res").innerHTML=`<div class="verdict" style="color:${vd[1]}">${t(vd[0])}</div><small style="color:var(--mute)">${t("prob")}: ${Math.round(p*100)}%</small><div class="gauge"><i style="left:calc(${p*100}% - 2px)"></i></div><div style="font-size:13px;color:var(--mute);margin-top:10px">${t("why")}</div>${cs.map(([w,s])=>`<span class="tok" style="background:${s>0?`rgba(255,138,138,${Math.min(.55,.15+s/5)})`:`rgba(127,216,176,${Math.min(.55,.15-s/5)})`}">${w} ${s>0?"▲":"▼"}</span>`).join("")}`;}
const EX={e1:"Urgent: your bank account is locked, verify your password at this link",e2:"Team meeting on Sunday at 10am, agenda attached",e3:"مبروك ربحت جائزة اضغط الرابط لاستلامها خلال ٢٤ ساعة",e4:"تم رفع شرائح المحاضرة على منصة مودل"};
function exBtns(){$("ex").innerHTML=Object.keys(EX).map(k=>`<button class="pill" data-k="${k}">${t(k)}</button>`).join("");$("ex").querySelectorAll("button").forEach(b=>b.onclick=()=>{$("msg").value=EX[b.dataset.k];predict()})}
$("msg").oninput=predict;$("retrain").onclick=train;
function onLang(){exBtns();if(model){show();predict()}}
$("msg").value=EX.e1;train();

applyLang();
