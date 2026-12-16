/* Tiny bilingual (AR/EN) i18n core · Dalia Alotibi */
/* ---------- tiny i18n core (shared) ---------- */
const T={_name:["Dalia Alotibi","داليا العتيبي"],_site:["Website","الموقع"],
h1:["PhishNet AI","فيش نت: كاشف التصيّد الذكي"],
lead:["A real machine-learning model (Multinomial Naive Bayes) trained in your browser on a labelled set of Arabic and English messages. Type any message and the model scores it and explains which words pushed the decision.","نموذج تعلم آلي حقيقي (Naive Bayes متعدد الحدود) يتدرّب داخل متصفحك على رسائل عربية وإنجليزية مصنّفة. اكتب أي رسالة وسيقيّمها النموذج ويشرح الكلمات اللي أثّرت على قراره."],
try:["Test a message","اختبر رسالة"],ph:["Paste an email or SMS…","الصق رسالة بريد أو SMS…"],
model:["How the model works","كيف يعمل النموذج"],
s1:["Tokenise text, normalise Arabic letters, and add word bigrams","تقسيم النص، وتوحيد الحروف العربية، وإضافة أزواج الكلمات"],s2:["Learn P(word | class) with Laplace smoothing","تعلّم P(الكلمة | الفئة) مع تنعيم لابلاس"],s3:["Evaluate on a held-out 25% test split","التقييم على ٢٥٪ من البيانات المحجوزة للاختبار"],
acc:["Accuracy","الدقة"],pre:["Precision","الضبط"],rec:["Recall","الاستدعاء"],cm:["Confusion matrix (test set)","مصفوفة الالتباس (بيانات الاختبار)"],
top:["Most 'phishy' words learned","أكثر الكلمات دلالة على التصيّد"],retrain:["↻ Re-shuffle & retrain","↻ خلط وإعادة تدريب"],
pp:["Predicted phishing","متوقع تصيّد"],ps:["Predicted safe","متوقع سليم"],ap:["Actual phishing","فعلياً تصيّد"],as:["Actual safe","فعلياً سليم"],
vP:["⚠ Likely phishing","⚠ غالباً تصيّد"],vS:["✓ Looks safe","✓ تبدو سليمة"],vU:["? Uncertain","؟ غير مؤكد"],prob:["Phishing probability","احتمالية التصيّد"],
why:["Words that influenced the decision:","الكلمات المؤثرة في القرار:"],
e1:["Bank alert","تنبيه بنكي"],e2:["Meeting","اجتماع"],e3:["Prize","جائزة"],e4:["Moodle","مودل"],
};
let LANG=(()=>{try{return localStorage.getItem("da-lang")||"ar"}catch(e){return "ar"}})();
const t=k=>(T[k]||[k,k])[LANG==="ar"?1:0];
function applyLang(){document.documentElement.lang=LANG;document.documentElement.dir=LANG==="ar"?"rtl":"ltr";
document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
document.querySelectorAll("[data-ph]").forEach(e=>e.placeholder=t(e.dataset.ph));
document.getElementById("langBtn").textContent=LANG==="ar"?"EN":"عربي";
try{localStorage.setItem("da-lang",LANG)}catch(e){}
if(typeof onLang==="function")onLang();}
document.getElementById("langBtn").onclick=()=>{LANG=LANG==="ar"?"en":"ar";applyLang()};
document.getElementById("yr").textContent=new Date().getFullYear();
