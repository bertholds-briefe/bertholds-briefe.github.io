const t=document.getElementById("tipp");let an=null;
const zu=()=>{t.hidden=true;an&&an.removeAttribute("aria-describedby");an=null};
const auf=w=>{zu();const d=document.querySelector(w.getAttribute("href"));if(!d)return;an=w;t.textContent=d.nextElementSibling.textContent;t.hidden=false;w.setAttribute("aria-describedby","tipp");
const r=w.getBoundingClientRect(),b=t.offsetWidth,h=t.offsetHeight;t.style.left=Math.max(12,Math.min(r.left,document.documentElement.clientWidth-b-12))+"px";t.style.top=(r.bottom+h+12<innerHeight?r.bottom+8:Math.max(8,r.top-h-8))+"px"};
document.querySelectorAll(".wort").forEach(w=>{w.addEventListener("mouseenter",()=>auf(w));w.addEventListener("mouseleave",zu);w.addEventListener("focus",()=>auf(w));w.addEventListener("blur",zu);w.addEventListener("click",e=>{e.preventDefault();auf(w)})});
addEventListener("scroll",zu,{passive:true});addEventListener("keydown",e=>e.key=="Escape"&&zu());
