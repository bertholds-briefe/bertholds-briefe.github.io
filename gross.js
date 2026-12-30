const L=[...document.querySelectorAll(".fotos a")].filter(a=>a.querySelector("img")),G=document.getElementById("gross"),I=G.querySelector("img"),R=G.querySelector(".rahmen"),N=G.querySelector(".nr"),V=G.querySelector(".vor"),Z=G.querySelector(".zurueck"),M=G.querySelector(".lupe");let k=0,start=0;
const lupe=an=>{G.classList.toggle("nah",an);M.textContent=an?"Kleiner":"Größer"};
const zeig=n=>{k=(n+L.length)%L.length;lupe(false);I.src=L[k].href;I.alt=L[k].querySelector("img").alt;N.textContent="Foto "+(k+1)+" von "+L.length;R.scrollTo(0,0)};
L.forEach((a,n)=>a.addEventListener("click",e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();start=n;zeig(n);G.showModal()}));
V.hidden=Z.hidden=L.length<2;V.onclick=()=>zeig(k+1);Z.onclick=()=>zeig(k-1);M.onclick=()=>lupe(!G.classList.contains("nah"));I.onclick=M.onclick;
G.querySelector(".zu").onclick=()=>G.close();G.addEventListener("close",()=>L[start].focus({preventScroll:true}));
R.addEventListener("click",e=>e.target==R&&G.close());
G.addEventListener("keydown",e=>{if(L.length>1&&!G.classList.contains("nah")){if(e.key=="ArrowRight")zeig(k+1);if(e.key=="ArrowLeft")zeig(k-1)}});
