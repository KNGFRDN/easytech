(() => {
const C=window.EASYTECH_CONFIG,D=window.EASYTECH_DATA,E=window.EasyTech;
document.addEventListener("click",e=>{
 const p=e.target.closest("[data-problem]");if(p){window.showEasyTechProblem(Number(p.dataset.problem));return}
 const f=e.target.closest("[data-filter]");if(f){window.renderEasyTechWork(f.dataset.filter);return}
 const theme=e.target.closest(".theme-toggle");if(theme){toggleTheme();return}
 const menu=e.target.closest(".menu-toggle");if(menu){const nav=document.getElementById("mobile-nav"),open=menu.getAttribute("aria-expanded")==="true";menu.setAttribute("aria-expanded",String(!open));menu.textContent=open?"Menu":"Close";nav.hidden=open;return}
 if(e.target.closest("#mobile-nav a")){document.getElementById("mobile-nav").hidden=true;const b=document.querySelector(".menu-toggle");b.setAttribute("aria-expanded","false");b.textContent="Menu"}
});
function updateEstimate(){let oneOff=0,monthly=0,items=[];document.querySelectorAll("[data-price]:checked").forEach(x=>{const price=Number(x.dataset.price);items.push(D.estimator.find(i=>i[0]===x.dataset.id)?.[1]||"");if(x.dataset.monthly==="true")monthly+=price;else oneOff+=price});document.getElementById("estimate-total").textContent=E.money(oneOff)+(monthly?" + "+E.money(monthly)+"/month":"");document.getElementById("estimate-send").href=E.wa(`Hi EasyTech, my estimate is ${E.money(oneOff)} one-off${monthly?" + "+E.money(monthly)+"/month":""}. I want: ${items.join(", ")||"to talk"}.`)}
document.addEventListener("change",e=>{if(e.target.matches("[data-price]"))updateEstimate()});updateEstimate();
const root=document.documentElement,meta=document.querySelector('meta[name="theme-color"]');
function applyTheme(t){root.classList.toggle("dark",t==="dark");meta?.setAttribute("content",t==="dark"?"#111111":"#F6F3EE");document.querySelectorAll(".theme-toggle").forEach(b=>{b.textContent=t==="dark"?"Light mode":"Dark mode";b.setAttribute("aria-pressed",String(t==="dark"))});try{localStorage.setItem("easytech-theme",t)}catch{}}
function toggleTheme(){applyTheme(root.classList.contains("dark")?"light":"dark")}
let initial;try{initial=localStorage.getItem("easytech-theme")}catch{}applyTheme(initial||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"));
const range=document.getElementById("compare-range"),before=document.getElementById("before-layer"),handle=document.querySelector(".compare-handle");
function updateCompare(){const n=range.value;before.style.clipPath=`inset(0 ${100-n}% 0 0)`;handle.style.left=n+"%"}range.addEventListener("input",updateCompare);updateCompare();
let step=0,answers={business:"",need:"",budget:"",name:"",contact:""};
const area=document.getElementById("contact-form-area");
const keys=["business","need","budget","name"],questions=["What's your business called?","What do you need help with?","Budget range?","Who should we call?"];
const validPhone=v=>/^(\+?254|0)[17]\d{8}$/.test(v.replace(/[\s-]/g,""));
function renderForm(error=""){area.innerHTML=`<div class="form-progress"><span style="width:${(step+1)*25}%"></span></div><div class="form-step-count">${step+1} / 4</div><p class="eyebrow">QUESTION ${step+1}</p><h3>${questions[step]}</h3><div id="step-input">${step===0?`<input id="business" class="form-input" placeholder="e.g. Mama Pima Salon" value="${E.esc(answers.business)}" autocomplete="organization">`:step===1?`<div class="choice-list">${D.needs.map(x=>`<button type="button" data-choice="need" data-value="${E.esc(x)}" class="${answers.need===x?"chosen":""}">${E.esc(x)}</button>`).join("")}</div>`:step===2?`<div class="choice-list">${D.budgets.map(x=>`<button type="button" data-choice="budget" data-value="${E.esc(x)}" class="${answers.budget===x?"chosen":""}">${E.esc(x)}</button>`).join("")}</div>`:`<label>Your name<input id="name" class="form-input" value="${E.esc(answers.name)}" autocomplete="name"></label><label>Phone (07… or +254…) or email<input id="contact" class="form-input" value="${E.esc(answers.contact)}" autocomplete="email"></label>`}</div><p class="form-error" role="alert">${E.esc(error)}</p><div class="form-controls"><button type="button" class="text-link" id="back" ${step===0?"disabled":""}>← Back</button>${step===0||step===3?`<button type="button" class="btn btn-dark" id="next">${step===3?"Send my details":"Next →"}</button>`:""}</div><p class="form-hint">Your details are used only to respond to this enquiry.</p>`}
function advance(){let err="";if(step===0&&answers.business.trim().length<2)err="Give us at least two characters, even if it's a nickname.";if(step===3){if(answers.name.trim().length<2)err="What should we call you?";else if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(answers.contact.trim())&&!validPhone(answers.contact))err="Enter a Kenyan phone number (07… or +254…) or an email address."}if(err){renderForm(err);return}if(step<3){step++;renderForm()}}
area.addEventListener("input",e=>{if(e.target.id in answers)answers[e.target.id]=e.target.value});
area.addEventListener("click",async e=>{
 const choice=e.target.closest("[data-choice]");if(choice){answers[choice.dataset.choice]=choice.dataset.value;step++;renderForm();return}
 if(e.target.id==="back"){step=Math.max(0,step-1);renderForm()}
 if(e.target.id==="next"){if(step<3){advance();return}answers.name=area.querySelector("#name").value;answers.contact=area.querySelector("#contact").value;let err="";if(answers.name.trim().length<2)err="What should we call you?";else if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(answers.contact.trim())&&!validPhone(answers.contact))err="Enter a Kenyan phone number (07… or +254…) or an email address.";if(err){renderForm(err);return}
 if(!C.formEndpoint){area.insertAdjacentHTML("beforeend",'<p class="form-error config-error">This form is not connected yet, so your message has not been sent. Please use WhatsApp or email below, or configure formEndpoint in js/config.js.</p>');return}
 const btn=area.querySelector("#next");btn.disabled=true;btn.textContent="Sending…";
 try{const res=await fetch(C.formEndpoint,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({...answers,source:"easytech-static-site"})});if(!res.ok)throw Error("Submission failed");const first=answers.name.trim().split(" ")[0];const summary=`Hi EasyTech, I'm ${answers.name}. Business: ${answers.business}. Need: ${answers.need}. Budget: ${answers.budget}.`;area.innerHTML=`<div class="success-state" role="status"><h3>Thanks, ${E.esc(first)}.<br><span class="mark">We're on it.</span></h3><p>A real person will reply within one working day. Want to skip the wait? Send the same details on WhatsApp.</p><a class="btn btn-dark" href="${E.wa(summary)}" target="_blank" rel="noopener">Continue on WhatsApp</a><button class="text-link" id="reset-form">Start again</button></div>`}catch{btn.disabled=false;btn.textContent="Send my details";area.insertAdjacentHTML("beforeend",'<p class="form-error">Something went wrong. Your message was not sent. Please try again or use WhatsApp/email.</p>')}
 }
 if(e.target.id==="reset-form"){step=0;answers={business:"",need:"",budget:"",name:"",contact:""};renderForm()}
});
renderForm();
})();
