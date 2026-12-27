const i=document.getElementById("suche"),nb=document.getElementById("nurb"),l=[...document.querySelectorAll("li[data-t]")],z=document.getElementById("zahl"),leer=document.querySelector(".leeren");
// Alte und abweichende Schreibweisen mitfinden: Paket/Packet, Urlaub/Uhrlaub, Goebbels/Göbbels, dass/daß, Theodor/Teodor
const muster=w=>new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/uh?rl/g,"uh?rl").replace(/ck|k/g,"c?k").replace(/oe|ö/g,"(?:oe|ö)").replace(/ae|ä/g,"(?:ae|ä)").replace(/ue|ü/g,"(?:ue|ü)").replace(/ss|ß/g,"(?:ss|ß)").replace(/th?eodor/g,"th?eodor"),"gi");
const stelle=(e,r)=>{r.lastIndex=+e.dataset.s;const m=r.exec(e.dataset.t);r.lastIndex=0;return m?[m.index,m.index+m[0].length]:null};
const fund=(e,R)=>{const f=e.querySelector(".fund"),t=e.dataset.t,s=+e.dataset.s;f.textContent="";f.hidden=true;let A=[];
R.slice(0,3).forEach(r=>{const p=stelle(e,r);if(!p||A.some(x=>p[0]>=x[0]&&p[1]<=x[1]))return;let a=Math.max(s,p[0]-45),b=Math.min(t.length,p[1]+55);if(a>s){const q=t.indexOf(" ",a);a=q<0||q>=p[0]?a:q+1}if(b<t.length){const q=t.lastIndexOf(" ",b);b=q>p[1]?q:b}A.push([a,b])});
A.sort((x,y)=>x[0]-y[0]);A.forEach(([a,b],n)=>{if(n)f.append(" ");f.append(a>s&&!n?"… ":"");const h=[];R.forEach(r=>{for(const m of t.slice(a,b).matchAll(r))h.push([a+m.index,a+m.index+m[0].length])});h.sort((x,y)=>x[0]-y[0]);let c=a;
h.forEach(([x,y])=>{if(x<c)return;const m=document.createElement("mark");m.textContent=t.slice(x,y);f.append(t.slice(c,x),m);c=y});f.append(t.slice(c,b)+(b<t.length?" …":""))});f.hidden=!A.length};
const such=()=>{const w=i.value.toLowerCase().split(/\s+/).filter(Boolean),R=w.map(muster);let n=0;l.forEach(e=>{const j=R.every(r=>e.dataset.t.search(r)>=0)&&(!nb.checked||"b" in e.dataset);e.hidden=!j;n+=j;fund(e,j?R.filter((r,k)=>w[k].length>1):[])});
document.querySelectorAll(".liste section").forEach(s=>s.hidden=!s.querySelector("li:not([hidden])"));document.querySelectorAll(".sprungliste a").forEach(a=>a.hidden=document.querySelector(a.getAttribute("href")).hidden);
z.textContent=n?n+(n==1?" Stück":" Stücke"):"Nichts gefunden. Vielleicht hilft ein kürzeres Wort, denn in den Briefen wird manches anders geschrieben.";leer.hidden=!i.value&&!nb.checked;
const p=new URLSearchParams();if(i.value)p.set("suche",i.value);if(nb.checked)p.set("nur","berthold");try{history.replaceState(null,"",location.pathname+(p+""?"?"+p:"")+location.hash)}catch(e){}};
i.addEventListener("input",such);nb.addEventListener("change",such);leer.onclick=()=>{i.value="";nb.checked=false;such();i.focus()};
const q=new URLSearchParams(location.search);if(q.get("suche"))i.value=q.get("suche");if(q.get("nur"))nb.checked=true;if(i.value||nb.checked)such();
