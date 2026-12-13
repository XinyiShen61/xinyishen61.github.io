const menu = document.querySelector("nav");
const toggle = document.querySelector(".toggle");
const anchors = [...menu.querySelectorAll("a")];
const sections = anchors.map(link => document.querySelector(link.hash));
const languages = document.querySelectorAll(".languages a");

// Carry the current section across translations, including when opening a new tab.
for (const link of languages) {
  if (location.protocol === "file:") link.href += "index.html";
}

function showMenu(open) {
  menu.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
}

toggle.addEventListener("click", () => showMenu(!menu.classList.contains("open")));
document.addEventListener("click", event => {
  if (!toggle.contains(event.target)) showMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    showMenu(false);
    toggle.focus();
  }
});
document.addEventListener("focusin", event => {
  if (!event.target.closest("header")) showMenu(false);
});
function highlightSection() {
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3;
  let current = 0;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= window.innerHeight * 0.3) current = index;
  });
  if (atEnd) current = sections.length - 1;
  const hash = current ? anchors[current].hash : "";
  for (const link of languages) {
    if (link.hash !== hash) link.hash = hash;
  }
  anchors.forEach((anchor, index) => {
    if (index === current) anchor.setAttribute("aria-current", "location");
    else anchor.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", highlightSection, {passive: true});
window.addEventListener("resize", highlightSection);
highlightSection();

// A light isometric crystal lattice frames the portrait.
const canvas = document.querySelector(".portrait canvas");
function drawLattice() {
  const scale = Math.min(devicePixelRatio, 2);
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  canvas.width = width * scale;
  canvas.height = height * scale;
  const pen = canvas.getContext("2d");
  pen.scale(scale, scale);
  const step = width / 15;
  const rise = step / Math.sqrt(3);
  pen.strokeStyle = "#689acc";
  pen.lineWidth = 0.9;
  pen.fillStyle = "#4e92ca";
  for (let i = 0; i <= 15; i++) {
    for (let j = -1; j * rise < height; j++) {
      if ((i + j) % 2) continue;
      const x = step * i;
      const y = rise * j;
      const topRight = Math.hypot((x / width - .76) * 1.6, y / height - .33);
      const lowerLeft = Math.hypot((x / width - .25) * 1.6, y / height - .67);
      const intensity = Math.max(0, 1 - Math.min(topRight,lowerLeft) * 2.55);
      if (!intensity) continue;
      pen.globalAlpha = intensity * .42;
      for (const [dx, dy] of [[step,rise],[step,-rise],[0,2*rise]]) {
        pen.beginPath();
        pen.moveTo(x,y);
        pen.lineTo(x + dx,y + dy);
        pen.stroke();
      }
      pen.globalAlpha = intensity * .5;
      pen.beginPath();
      pen.arc(x,y, (i + j) % 4 ? 2.3 : 4.5, 0, 2 * Math.PI);
      pen.fill();
    }
  }
}
new ResizeObserver(drawLattice).observe(canvas);

if (location.protocol === "file:") {
  const cv = document.querySelector("header .button");
  cv.removeAttribute("download");
  cv.target = "_blank";
  cv.rel = "noopener";
  const label = document.querySelector("footer .button").textContent.trim();
  cv.querySelector("span").textContent = label;
  cv.setAttribute("aria-label", label);
}

// Linked figure previews still open their original images without JavaScript.
const modal = document.getElementById("figure");
if (modal.showModal) {
  document.querySelectorAll(".preview").forEach(link => {
    link.setAttribute("aria-haspopup","dialog");
    link.addEventListener("click", e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      const entry = link.closest(".paper");
      const img = modal.querySelector("img");
      img.src = link.href;
      img.alt = link.querySelector("img").alt;
      modal.querySelector("#fig-title").textContent = entry.querySelector("h3").textContent;
      const source = modal.querySelector("a");
      source.href = entry.querySelector(".doi").href;
      source.textContent = entry.querySelector("cite").textContent + " · " + link.dataset.caption + " ↗";
      modal.showModal();
    });
  });
  modal.addEventListener("click", e => { if (e.target === modal) modal.close() });
}

const spectrum = document.getElementById("spectrum");
if (spectrum.showModal) {
  const link = document.querySelector(".tandem");
  link.setAttribute("aria-haspopup", "dialog");
  link.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    spectrum.showModal();
  });
  spectrum.addEventListener("click", event => {
    if (event.target === spectrum) spectrum.close();
  });
}

// Light enters a stack of transparent electrodes and photovoltaic films.
function solarIllustration() {
  const art = document.querySelector(".news-art canvas");
  const g = art.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const color = ["#65daff","#44ecdc","#acc3ff","#e4fbff"];
  function line(points,stroke,width=1,fill=null) {
    g.beginPath();
    points.forEach(([x,y],i) => i ? g.lineTo(x,y) : g.moveTo(x,y));
    if (fill) {g.closePath();g.fillStyle=fill;g.fill()}
    g.strokeStyle = stroke;
    g.lineWidth = width;
    g.stroke();
  }
  function point(x,y,r,c) {
    g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=c;g.fill();
  }
  function draw(t) {
    g.clearRect(0,0,700,520);
    for (let i=0;i<670;i++) {
      const x=(i*113.3)%700, y=260+Math.sin(i*4.52)*183+36*Math.sin(x/75+i*.34);
      g.globalAlpha=(1-Math.abs(x-350)/350)*.48;
      point(x,y,.6+(i%7)*.14,color[i%4]);
    }
    g.globalAlpha=1;
    for (let i=0;i<6;i++) {
      const start=109+i*19;
      const path = [[start,313+i*8],[start-60,342+i*8],[start-60,389+i*8],[start-135,425+i*8]];
      line(path,"#4ac2dc55",1.4);
      point(...path[3],3,"#83e3f9");
    }
    const layers=[[333,"#127899","#1f4676"],[294,"#39589e","#55469f"],[236,"#664fc6","#0878b2"],[184,"#076d98","#068e94"]];
    layers.forEach(([y,a,b],k)=>{
      const left=[114,y+10],top=[380,y-97],right=[586,y-11],front=[320,y+101];
      const gradient=g.createLinearGradient(132,y+60,531,y-18);
      gradient.addColorStop(0,a);gradient.addColorStop(1,b);
      line([left,front,right,[586,y-2],[320,y+111],[114,y+19]],"#80dcedac",1.3,"#102d4a");
      line([left,top,right,front],"#77eaf9",1.6,gradient);
      if(k!==3) return;
      g.save();g.clip();
      for(let i=-10;i<=15;i++) {
        const x=114+i*26.6, h=y+10-i*10.7;
        line([[x,h],[x+210,h+92]],"#9df6ff91",1.7);
        line([[90,y+i*14],[600,y+i*14-211]],"#c3ffff50",1);
      }
      const shine=g.createRadialGradient(325,181,2,325,181,180);
      shine.addColorStop(0,"#8affecaa");shine.addColorStop(1,"#3eaaff00");
      g.fillStyle=shine;g.fillRect(0,0,700,520);
      g.restore();
    });
    g.globalCompositeOperation="lighter";
    for(let i=0;i<63;i++){
      const x=222+((53*i)%248), y=175-(x-345)*.37+Math.sin(i*12.3)*43;
      const f=(i*.321+t*(.18+(i%3)*.032))%1;
      const x1=x+(1-f)*92, y1=y-(1-f)*162;
      g.globalAlpha=.16+.63*Math.sin(Math.PI*f);
      line([[x1+13,y1-23],[x1,y1]],color[i%4],.85);
      point(x1,y1,1+i%4*.49,color[i%4]);
      if (f>.87){g.globalAlpha=(f-.87)*4;point(x,y,3,color[i%4])}
    }
    g.globalAlpha=1;g.globalCompositeOperation="source-over";
  }
  let frame,visible=false,start=0;
  function animate(now) {
    draw(now/1000);
    if(visible && !reduce.matches && !document.hidden && now-start<4900) frame=requestAnimationFrame(animate);
  }
  function refresh() {cancelAnimationFrame(frame);start=performance.now();animate(start)}
  new IntersectionObserver(([s])=>{visible=s.isIntersecting;refresh()}).observe(art);
  reduce.addEventListener("change",refresh);
  document.addEventListener("visibilitychange",refresh);
  refresh();
}
solarIllustration();
