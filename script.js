// Edit the banner text here
const CONFIG={
  campus:"Dhawalagiri Multiple Campus, Baglung",
  title:"Welcome Program",
  message:"A warm welcome to all of you",
  date:"Paush 7, 2083"
};

const SEMESTER="BICTE First Semester(2083 Batch)";
document.querySelectorAll(".marquee span").forEach(e=>e.textContent=SEMESTER);
for(const k in CONFIG) document.getElementById(k).textContent=CONFIG[k];

const SEMESTER="BICTE First Semester(2083 batch)";
const MARQUEE_TEXT=Array(8).fill(SEMESTER).join("     •     ");
document.querySelectorAll(".marquee span").forEach(e=>e.textContent=MARQUEE_TEXT);

const $=id=>document.getElementById(id), stage=$("stage"), hint=$("hint");

$("lamp").onclick=()=>{
  if(stage.classList.contains("lit")) return;
  stage.classList.add("lit","open");
  hint.textContent="Welcome!";
  $("banner").inert=false;

  // Start petals & balloons after curtains begin opening
  setTimeout(()=>{
    petals();
    balloons(14);
  },1200);

  // Light left & right diyas after curtain finishes opening
  setTimeout(()=>{
    document.querySelectorAll(".diya--left, .diya--right").forEach(d=>{
      d.classList.add("is-lit");
      d.setAttribute("aria-pressed","true");
      d.setAttribute("aria-label","Extinguish the lamp");
    });
  },1600);
};

// Optional manual toggle for left/right diyas
document.querySelectorAll(".diya").forEach(btn=>{
  btn.addEventListener("click",()=>{
    const lit=btn.classList.toggle("is-lit");
    btn.setAttribute("aria-pressed",String(lit));
    btn.setAttribute("aria-label",lit ? "Extinguish the lamp" : "Light the lamp");
  });
});

function petals() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const spawn = () => {
    for (let i = 0; i < 60; i++) {
      const p = document.createElement("i");
      p.className = "petal";
      p.style.cssText = `left:${Math.random() * 100}%;background:${["#e8202f", "#ffb300", "#fff", "#ff6f91"][i % 4]};animation-duration:${3 + Math.random() * 3}s;animation-delay:${Math.random() * 2}s`;
      p.onanimationend = () => p.remove();
      setTimeout(() => p.remove(), 10000);
      document.body.appendChild(p);
    }
  };

  spawn();
  setInterval(spawn, 6000);
}

function balloons(count = 14) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  if (!document.getElementById("balloon-styles")) {
    const s = document.createElement("style");
    s.id = "balloon-styles";
    s.textContent = `
      .balloon {
        position: fixed;
        bottom: -80px;
        border-radius: 50% 50% 48% 48% / 56% 56% 44% 44%;
        pointer-events: none;
        z-index: 2;
        opacity: 0;
        will-change: transform, translate, rotate, opacity;
        box-shadow:
          inset -3px -5px 8px rgba(0,0,0,.18),
          inset 4px 5px 10px rgba(255,255,255,.55);
        animation:
          balloon-rise var(--dur, 8s) cubic-bezier(.25,.55,.35,1) forwards,
          balloon-sway var(--sway, 2.6s) ease-in-out infinite alternate;
      }
      .balloon::after {
        content: "";
        position: absolute;
        left: 50%;
        top: 100%;
        width: 1px;
        height: 30px;
        background: linear-gradient(to bottom, rgba(255,255,255,.7), rgba(255,255,255,0));
        transform: translateX(-50%);
      }
      @keyframes balloon-rise {
        0%   { transform: translateY(0);                            opacity: 0; }
        8%   { opacity: .9; }
        82%  { opacity: .9; }
        100% { transform: translateY(calc(-1 * var(--rise, 45vh))); opacity: 0; }
      }
      @keyframes balloon-sway {
        from { translate: -14px 0; rotate: -6deg; }
        to   { translate:  14px 0; rotate:  6deg; }
      }
    `;
    document.head.appendChild(s);
  }

  const colors = ["#e8202f", "#ffb300", "#ff6f91", "#4fc3f7", "#81c784", "#ba68c8"];

  const spawn = () => {
    for (let i = 0; i < count; i++) {
      const b = document.createElement("i");
      b.className = "balloon";

      const size = 14 + Math.random() * 16;

      b.style.cssText = `
        left:${4 + Math.random() * 88}%;
        width:${size}px;
        height:${size * 1.22}px;
        background:${colors[Math.floor(Math.random() * colors.length)]};
        --rise:${30 + Math.random() * 22}vh;
        --dur:${6 + Math.random() * 5}s;
        --sway:${1.8 + Math.random() * 1.6}s;
        animation-delay:${Math.random() * 5}s, ${Math.random() * 2}s;
      `;

      b.addEventListener("animationend", e => {
        if (e.animationName === "balloon-rise") b.remove();
      });
      setTimeout(() => b.remove(), 20000);

      document.body.appendChild(b);
    }
  };

  spawn();
  setInterval(spawn, 8000);
}
