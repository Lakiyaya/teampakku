/* CYBER PARTICLE BACKGROUND */
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");

canvas.width = innerWidth;
canvas.height = innerHeight;

const nodes = [];
for(let i=0;i<70;i++){
  nodes.push({
    x:Math.random()*canvas.width,
    y:Math.random()*canvas.height,
    vx:(Math.random()-0.5)*0.4,
    vy:(Math.random()-0.5)*0.4
  });
}

function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

  for(let i=0;i<nodes.length;i++){
    const n = nodes[i];
    n.x += n.vx;
    n.y += n.vy;

    if(n.x<0||n.x>canvas.width) n.vx*=-1;
    if(n.y<0||n.y>canvas.height) n.vy*=-1;

    ctx.fillStyle="#3aa0ff";
    ctx.beginPath();
    ctx.arc(n.x,n.y,2,0,Math.PI*2);
    ctx.fill();

    for(let j=i;j<nodes.length;j++){
      const m = nodes[j];
      const d = Math.hypot(n.x-m.x,n.y-m.y);
      if(d<120){
        ctx.strokeStyle="rgba(58,160,255,0.12)";
        ctx.beginPath();
        ctx.moveTo(n.x,n.y);
        ctx.lineTo(m.x,m.y);
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animate);
}
animate();

/* TYPING EFFECT HERO */
const text = [
  "Ethical Hacking & Cyber Security",
  "Penetration Testing & Bug Research",
  "Secure Systems • Responsible Testing"
];

let i=0,j=0;
const typing = document.getElementById("typing");

function type(){
  if(j < text[i].length){
    typing.innerHTML += text[i][j];
    j++;
    setTimeout(type,70);
  }else{
    setTimeout(()=>{
      typing.innerHTML="";
      j=0;
      i=(i+1)%text.length;
      type();
    },2000);
  }
}
type();