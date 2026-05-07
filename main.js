/* ─── FONDO ESTRELLADO ─── */
const canvas=document.getElementById("star-canvas");
const ctx=canvas.getContext("2d");
let W,H,stars=[];
function resize(){W=canvas.width=window.innerWidth;H=canvas.height=window.innerHeight}
function initStars(){
  stars=[];
  const colors=["rgba(184,168,212,","rgba(232,160,176,","rgba(255,245,232,","rgba(240,200,120,"];
  for(let i=0;i<200;i++){
    stars.push({
      x:Math.random()*W,y:Math.random()*H*.75,
      r:Math.random()*1.3+.2,a:Math.random()*.45+.1,
      speed:Math.random()*.003+.001,phase:Math.random()*Math.PI*2,
      color:colors[Math.floor(Math.random()*colors.length)]
    })
  }
}
function drawBg(){
  const g=ctx.createLinearGradient(0,0,0,H);
  g.addColorStop(0,"rgba(20,25,34,1)");
  g.addColorStop(.4,"rgba(22,30,34,1)");
  g.addColorStop(1,"rgba(14,20,22,1)");
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H)
}
function drawStars(t){
  ctx.clearRect(0,0,W,H);drawBg();
  for(const s of stars){
    const f=.5+.5*Math.sin(t*s.speed*60+s.phase);
    ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    ctx.fillStyle=`${s.color}${(s.a*f).toFixed(2)})`;ctx.fill()
  }
}

/* ─── CONSTELACIONES ─── */
const CONS=[
  {name:"Aries",sym:"♈",pts:[[10,50],[30,30],[50,45],[70,25],[90,40]]},
  {name:"Tauro",sym:"♉",pts:[[20,60],[40,40],[60,55],[50,30],[70,35]]},
  {name:"Géminis",sym:"♊",pts:[[20,20],[20,80],[50,50],[80,20],[80,80]]},
  {name:"Cáncer",sym:"♋",pts:[[50,10],[30,40],[50,70],[70,40],[50,10]]},
  {name:"Leo",sym:"♌",pts:[[10,30],[30,20],[50,40],[40,70],[60,70],[80,50],[90,25]]},
  {name:"Virgo",sym:"♍",pts:[[50,10],[30,35],[50,60],[70,35],[50,10],[50,80]]},
  {name:"Libra",sym:"♎",pts:[[10,60],[50,60],[90,60],[50,10],[50,60]]},
  {name:"Escorpio",sym:"♏",pts:[[10,30],[30,50],[50,30],[70,50],[80,40],[90,60],[80,80]]},
  {name:"Sagitario",sym:"♐",pts:[[10,80],[50,40],[90,10],[70,10],[90,10],[90,30]]},
  {name:"Capricornio",sym:"♑",pts:[[10,20],[30,50],[60,40],[80,70],[90,50]]},
  {name:"Acuario",sym:"♒",pts:[[10,40],[30,20],[50,40],[70,20],[90,40],[10,60],[30,80],[50,60],[70,80],[90,60]]},
  {name:"Piscis",sym:"♓",pts:[[50,10],[20,50],[50,90],[80,50],[50,10]]}
];
const POS=[[6,4],[23,7],[42,2],[61,6],[80,3],[93,8],[4,48],[19,53],[39,47],[59,51],[77,46],[93,52]];

function buildConstellations(){
  const layer=document.getElementById("constellation-layer");
  CONS.forEach((c,i)=>{
    const[bx,by]=POS[i];
    const sz=80+Math.random()*55;
    const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
    svg.setAttribute("width",sz);svg.setAttribute("height",sz);
    svg.style.cssText=`position:absolute;left:${bx}%;top:${by+Math.random()*28}%;transform:translate(-50%,-50%);opacity:.14;transition:opacity .45s,filter .45s;pointer-events:all;cursor:default`;
    const pts=c.pts.map(([px,py])=>({x:(px/100)*sz,y:(py/100)*sz}));
    for(let j=0;j<pts.length-1;j++){
      const l=document.createElementNS("http://www.w3.org/2000/svg","line");
      l.setAttribute("x1",pts[j].x);l.setAttribute("y1",pts[j].y);
      l.setAttribute("x2",pts[j+1].x);l.setAttribute("y2",pts[j+1].y);
      l.setAttribute("stroke","#e8a0b0");l.setAttribute("stroke-width","0.75");
      l.setAttribute("stroke-opacity","0.6");svg.appendChild(l)
    }
    pts.forEach(pt=>{
      const ci=document.createElementNS("http://www.w3.org/2000/svg","circle");
      ci.setAttribute("cx",pt.x);ci.setAttribute("cy",pt.y);ci.setAttribute("r","2.2");
      ci.setAttribute("fill","#f2e8ef");ci.setAttribute("opacity","0.9");svg.appendChild(ci)
    });
    const txt=document.createElementNS("http://www.w3.org/2000/svg","text");
    txt.setAttribute("x",sz/2);txt.setAttribute("y",sz-3);
    txt.setAttribute("text-anchor","middle");txt.setAttribute("fill","#f0b87a");
    txt.setAttribute("font-size","10");txt.setAttribute("opacity","0.45");
    txt.setAttribute("font-family","Georgia,serif");
    txt.textContent=c.sym+" "+c.name;svg.appendChild(txt);
    layer.appendChild(svg);
    const tip=document.createElement("div");
    tip.textContent=c.sym+" "+c.name;
    tip.style.cssText="position:fixed;background:rgba(14,20,22,.92);border:1px solid rgba(240,184,122,.38);color:#f0c878;font-family:'Cormorant Garamond',Georgia,serif;font-style:italic;font-size:11px;padding:4px 12px;border-radius:20px;white-space:nowrap;pointer-events:none;opacity:0;transition:opacity .25s;z-index:9999";
    document.body.appendChild(tip);
    svg.addEventListener("mouseenter",()=>{svg.style.opacity=".88";svg.style.filter="drop-shadow(0 0 8px rgba(232,160,176,.8)) drop-shadow(0 0 18px rgba(232,160,176,.4))";tip.style.opacity="1"});
    svg.addEventListener("mousemove",e=>{tip.style.left=(e.clientX+14)+"px";tip.style.top=(e.clientY-24)+"px"});
    svg.addEventListener("mouseleave",()=>{svg.style.opacity=".14";svg.style.filter="none";tip.style.opacity="0"});
    svg.addEventListener("touchstart",e=>{e.preventDefault();svg.style.opacity=".88";svg.style.filter="drop-shadow(0 0 8px rgba(232,160,176,.8))";setTimeout(()=>{svg.style.opacity=".14";svg.style.filter="none"},1800)},{passive:false})
  })
}

/* ─── CARRUSEL ─── */
let idx=0;
let autoplayTimer=null;

function goSlide(dir){
  const track=document.getElementById("carrusel");
  const cards=track.querySelectorAll(".testimonial-card");
  const dots=document.querySelectorAll(".carousel-dot");
  if(dir==="prev") idx=(idx-1+cards.length)%cards.length;
  else if(dir==="next") idx=(idx+1)%cards.length;
  else idx=dir;
  track.scrollTo({left:cards[idx].offsetLeft - track.offsetLeft, behavior:"smooth"});
  dots.forEach((d,i)=>d.classList.toggle("active",i===idx));
}

function startAutoplay(){
  autoplayTimer=setInterval(()=>{
    const track=document.getElementById("carrusel");
    const cards=track.querySelectorAll(".testimonial-card");
    const dots=document.querySelectorAll(".carousel-dot");
    idx=(idx+1)%cards.length;
    track.scrollTo({left:cards[idx].offsetLeft - track.offsetLeft, behavior:"smooth"});
    dots.forEach((d,i)=>d.classList.toggle("active",i===idx));
  }, 6000);
}

function stopAutoplay(){
  clearInterval(autoplayTimer);
}

// Pause on hover/touch
const carruselEl=document.getElementById("carrusel");
carruselEl.addEventListener("mouseenter", stopAutoplay);
carruselEl.addEventListener("mouseleave", startAutoplay);
carruselEl.addEventListener("touchstart", stopAutoplay, {passive:true});
carruselEl.addEventListener("touchend", ()=>setTimeout(startAutoplay, 8000), {passive:true});

// Also pause when user clicks arrows
document.querySelectorAll(".arrow-btn").forEach(btn=>{
  btn.addEventListener("click",()=>{
    stopAutoplay();
    setTimeout(startAutoplay, 8000);
  });
});

startAutoplay();

/* ─── INIT ─── */
resize();initStars();buildConstellations();
function loop(t){drawStars(t/1000);requestAnimationFrame(loop)}
requestAnimationFrame(loop);
window.addEventListener("resize",()=>{resize();initStars()});