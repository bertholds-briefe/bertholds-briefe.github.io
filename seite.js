{ // eigener Bereich, damit sich die Namen nicht mit gross.js und worte.js überschneiden
const H=document.documentElement,F=document.querySelector(".farben"),B=document.querySelector(".menue"),NV=document.getElementById("haupt");
const farbe=()=>{const d=H.classList.contains("dunkel");F.textContent=d?"Helle Ansicht":"Dunkle Ansicht"};
F.hidden=false;farbe();F.onclick=()=>{const d=H.classList.toggle("dunkel");try{localStorage.setItem("farben",d?"dunkel":"hell")}catch(e){}farbe()};
B.hidden=false;H.classList.add("js");const menue=an=>{if(an&&window.kapzu)kapzu();NV.classList.toggle("auf",an);B.setAttribute("aria-expanded",an);B.textContent=an?"Schließen":"Menü"};
B.onclick=()=>menue(!NV.classList.contains("auf"));NV.addEventListener("click",e=>e.target.closest("a")&&menue(false));
const K=document.querySelector(".kapitel");
if(K){const L=[...K.querySelectorAll("a")],T=L.map(a=>document.querySelector(a.getAttribute("href"))),W=document.createElement("button");let j=-2;
K.id="kapitel";W.className="kapwahl";W.setAttribute("aria-controls","kapitel");W.innerHTML="<small></small><b></b>";document.querySelector(".marke").after(W);
const auf=an=>{if(an)menue(false);K.classList.toggle("auf",an);W.setAttribute("aria-expanded",an);if(an)(L[j]||L[0]).focus({preventScroll:true})};window.kapzu=()=>auf(false);auf(false);
W.onclick=()=>auf(!K.classList.contains("auf"));K.addEventListener("click",e=>{const n=L.indexOf(e.target.closest("a"));if(n<0)return;auf(false);const h=T[n].querySelector("h2");h.tabIndex=-1;setTimeout(()=>h.focus({preventScroll:true}))});
K.addEventListener("focusout",e=>{const r=e.relatedTarget;if(r&&r!=W&&!K.contains(r))auf(false)});
addEventListener("keydown",e=>{if(e.key=="Escape"&&K.classList.contains("auf")){auf(false);W.focus()}});
document.addEventListener("click",e=>{if(!e.target.closest(".kapitel,.kapwahl"))auf(false)});
const wo=()=>{const y=innerHeight*.35;let n=-1;T.forEach((t,i)=>{if(t.getBoundingClientRect().top<y)n=i});if(n==j)return;j=n;
H.classList.toggle("imkapitel",n>=0);if(n<0)auf(false);else{W.firstChild.textContent="Kapitel "+(n+1)+" von "+L.length;W.lastChild.textContent=L[n].textContent}
L.forEach((a,i)=>i==n?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current"))};
addEventListener("scroll",wo,{passive:true});addEventListener("resize",wo);wo()}
const G=document.getElementById("kgross");
if(G){const P=document.querySelector(".blattkarte"),R=G.querySelector(".krahmen"),V=P.firstElementChild,X=document.querySelector(".kzoom"),M=G.querySelector(".kweit"),Q=G.querySelector(".knah"),ST=[1,1.6,2.4,3.6],WK=G.querySelector(".kwink");let s=1;
const naechste=e=>{const a=e.target.closest("a");if(a)return a;let b=null,w=28;V.querySelectorAll("a").forEach(p=>{const r=p.getBoundingClientRect(),d=Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2);if(d<w){w=d;b=p}});return b}; // knapp daneben getippt: der nächste Punkt gilt
P.addEventListener("click",e=>{if(e.target.closest("a"))return;const a=naechste(e);if(a){location.hash="";location.hash=a.getAttribute("href")}});
const gr=n=>{const x=(R.scrollLeft+R.clientWidth/2)/R.scrollWidth,y=(R.scrollTop+R.clientHeight/2)/R.scrollHeight;s=n;V.style.width=Math.min(R.clientWidth,R.clientHeight)*ST[s]+"px";M.disabled=!s;Q.disabled=s==ST.length-1;R.scrollTo(x*R.scrollWidth-R.clientWidth/2,y*R.scrollHeight-R.clientHeight/2)};
X.hidden=false;X.onclick=()=>{R.append(V);G.showModal();gr(0);WK.hidden=innerWidth>800;if(innerWidth<=800){gr(1);setTimeout(()=>R.addEventListener("scroll",()=>WK.hidden=true,{once:true}),400)}};M.onclick=()=>gr(Math.max(0,s-1));Q.onclick=()=>gr(Math.min(ST.length-1,s+1));
G.querySelector(".kzu").onclick=()=>G.close();const zurueck=()=>{V.style.width="";P.append(V)};G.addEventListener("close",()=>{zurueck();X.focus({preventScroll:true})});
R.addEventListener("click",e=>{const a=naechste(e);if(a){e.preventDefault();G.close();location.hash="";location.hash=a.getAttribute("href")}})}
}
