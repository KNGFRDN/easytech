(() => {
const fine=matchMedia("(pointer:fine)").matches;
if(fine){document.documentElement.classList.add("has-cursor");const cursor=document.createElement("div");cursor.className="custom-cursor";cursor.setAttribute("aria-hidden","true");document.body.append(cursor);let x=-100,y=-100,tx=-100,ty=-100,hover=false;window.addEventListener("pointermove",e=>{tx=e.clientX;ty=e.clientY});document.addEventListener("pointerover",e=>{hover=!!e.target.closest("a,button,input,textarea,select,label,[role=button]");cursor.classList.toggle("hover",hover)});function tick(){x+=(tx-x)*.35;y+=(ty-y)*.35;cursor.style.transform=`translate(${x}px,${y}px)`;requestAnimationFrame(tick)}tick()}
if("IntersectionObserver"in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll("main section,.section-head,.hero-art").forEach(el=>io.observe(el))}
})();
