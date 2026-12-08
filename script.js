// Pink Stargazer lilies built from ASCII characters.
const art = document.getElementById("art");
const W = Math.min(112, Math.max(68, Math.floor((window.innerWidth - 30) / 7)));
const H = 58;
const blank = () => Array.from({length:H},()=>Array.from({length:W},()=>({c:" ",k:"#ffadd0"})));
const pick = a => a[Math.floor(Math.random()*a.length)];
function put(g,x,y,c,k) {
  x=Math.round(x); y=Math.round(y);
  if(y>=0&&y<H&&x>=0&&x<W) g[y][x]={c,k};
}
function stroke(g,x0,y0,x1,y1,k,chars=[".",":","+","x"]) {
  const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)*2));
  for(let i=0;i<=n;i++){const t=i/n;put(g,x0+(x1-x0)*t,y0+(y1-y0)*t,pick(chars),k);}
}

// Stargazer petals are long, pointed and recurved, with pale edges and dark freckles.
function stargazerPetal(g,cx,cy,angle,length,width,baseColor,variant) {
  const steps=Math.ceil(length*3.5);
  for(let i=0;i<=steps;i++){
    const t=i/steps;
    const along=(t-.5)*2*length;
    const taper=Math.pow(Math.sin(Math.PI*t),.72);
    const curl=Math.sin(t*Math.PI*1.25)*1.15;
    const half=width*taper;
    for(let s=-Math.ceil(half);s<=Math.ceil(half);s++){
      const edge=Math.abs(s)/Math.max(.1,half);
      if(edge>1 || Math.random()<.035) continue;
      const bend=along+curl;
      const x=cx+bend*Math.cos(angle)-s*Math.sin(angle);
      const y=cy+(bend*Math.sin(angle)+s*Math.cos(angle))*.66;
      let color=baseColor, ch;
      if(edge>.82){color="#ffe0ed";ch=pick([".",":","*","+"]);}
      else if(edge>.53){color=variant%2?"#ff9bc7":"#f76eaa";ch=pick([":",";","+","x","X"]);}
      else {color=pick(["#ffb8d7","#f46aa7","#e84e91","#ffc8df"]);ch=pick([".",":",";","+","x","X","#","%"]);}
      put(g,x,y,ch,color);
    }
  }
  // Midrib, fine lines from the throat to the petal tip.
  for(let t=-.34;t<=.4;t+=.075){
    const d=t*2*length;
    put(g,cx+d*Math.cos(angle),cy+d*Math.sin(angle)*.66,":","#ffe5ef");
  }
}
function flower(g,cx,cy,size,rotation=0){
  const colors=["#f56ca8","#ff91bd","#ec5a9a","#ffadd0","#f47aad","#e95091"];
  // Three broad outer petals and three narrower inner petals.
  for(let p=0;p<6;p++){
    const a=rotation+p*Math.PI/3;
    const len=(p%2?10.8:12.2)*size;
    const wide=(p%2?3.7:3.2)*size;
    stargazerPetal(g,cx,cy,a,len,wide,colors[p],p);
  }
  // Distinctive stargazer freckles near the throat of each petal.
  for(let p=0;p<6;p++){
    const a=rotation+p*Math.PI/3;
    for(let i=0;i<12;i++){
      const t=.12+Math.random()*.42, side=(Math.random()-.5)*3.5*size;
      const d=(t-.5)*24*size;
      const x=cx+d*Math.cos(a)-side*Math.sin(a);
      const y=cy+(d*Math.sin(a)+side*Math.cos(a))*.66;
      put(g,x,y,pick(["'","·",":","•"]),"#8f315f");
    }
  }
  // Long, unmistakable lily stamens with golden anthers.
  for(let i=0;i<5;i++){
    const a=rotation+(i-2)*.22;
    const ex=cx+Math.cos(a)*6.2*size, ey=cy+Math.sin(a)*4.2*size;
    stroke(g,cx,cy,ex,ey,"#e8bd78",["/","'","|",":"]);
    put(g,ex,ey,pick(["◆","*","x"]),"#ffe0a1");
  }
  put(g,cx,cy,"✦","#fff0d4");
}
function leaf(g,x,y,dx,dy,color){
  stroke(g,x,y,x+dx,y+dy,color,["/","\\","x","+"]);
  for(let t=.18;t<.9;t+=.13){
    const px=x+dx*t,py=y+dy*t;
    stroke(g,px,py,px-dy*.34,py+dx*.2,color,[".",":","/"]);
    stroke(g,px,py,px+dy*.34,py-dx*.2,color,[".",":","\\"]);
  }
}
function makeBouquet(){
  const g=blank(),m=Math.floor(W/2);
  // Fine stems, pointed leaves and unopened buds.
  stroke(g,m+1,55,m,31,"#4d9c6e",["|","/","\\","!"]);
  stroke(g,m-2,54,m-14,31,"#438b63",["|","/","\\"]);
  stroke(g,m+3,54,m+15,32,"#559e70",["|","/","\\"]);
  leaf(g,m,48,-17,-9,"#55a875");
  leaf(g,m+1,44,17,-10,"#4c9a6a");
  leaf(g,m-1,39,-14,-10,"#3f895f");
  leaf(g,m+1,36,14,-10,"#4b9869");
  leaf(g,m,51,8,-6,"#4a9668");
  // Open pink Stargazers facing slightly different directions.
  flower(g,m,21,1.08,-.10);
  flower(g,m-19,30,.76,.16);
  flower(g,m+19,31,.73,-.16);
  flower(g,m-10,12,.62,.12);
  flower(g,m+11,13,.60,-.12);
  // A couple of closed buds help the bouquet feel botanical, not like a logo.
  stroke(g,m-14,31,m-20,22,"#559e70",["|","/"]);
  stroke(g,m+14,32,m+21,23,"#559e70",["|","\\"]);
  for(let i=0;i<32;i++){
    const x=Math.random()*W,y=4+Math.random()*48;
    if(Math.random()>.38) put(g,x,y,pick(["·",".","*","'"]),"#bd6b99");
  }
  return g;
}
function escapeChar(c){return c.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");}
function render(g){return g.map(row=>row.map(v=>`<span style="color:${v.k}">${escapeChar(v.c)}</span>`).join("")).join("\n");}
// Draw the whole bouquet immediately so the Stargazers are always visible.
const drawing = makeBouquet();
if (art) art.innerHTML = render(drawing);

// Play only the selected final-chorus section of the supplied MP3.
const musicButton = document.getElementById("musicToggle");
const anniversaryAudio = document.getElementById("anniversaryAudio");
const chorusStart = 171; // 2:51
const chorusEnd = 210;   // 3:30

function setMusicButton(playing) {
  if (!musicButton) return;
  musicButton.setAttribute("aria-pressed", String(playing));
  musicButton.setAttribute("aria-label", playing ? "Pause the song" : "Play the song");
  musicButton.title = playing ? "Pause the song" : "Play the song";
}

function playChorus() {
  if (!anniversaryAudio) return;
  try {
    // Seek first, then call play immediately inside the user's tap gesture.
    if (anniversaryAudio.currentTime < chorusStart || anniversaryAudio.currentTime >= chorusEnd) {
      anniversaryAudio.currentTime = chorusStart;
    }
    const playRequest = anniversaryAudio.play();
    if (playRequest && typeof playRequest.then === "function") {
      playRequest.then(() => setMusicButton(true)).catch((error) => {
        setMusicButton(false);
        console.warn("Audio playback could not start:", error);
      });
    } else {
      setMusicButton(true);
    }
  } catch (error) {
    setMusicButton(false);
    console.warn("Audio playback could not start:", error);
  }
}

// Expose the opener directly to the button as a reliable fallback for browsers.
let letterHasOpened = false;
window.openAnniversaryLetter = function () {
  if (letterHasOpened) return;
  letterHasOpened = true;
  const envelopeScene = document.getElementById("envelopeScene");
  if (envelopeScene) envelopeScene.classList.add("opening");
  document.body.classList.add("letter-open");
  // Start the selected chorus directly from the user's interaction.
  playChorus();
  window.setTimeout(() => {
    if (envelopeScene) envelopeScene.classList.add("dismissed");
    document.body.classList.remove("waiting-to-open");
  }, 1900);
};

// Backup interaction: tapping anywhere on the envelope scene opens the letter.
// The capture listener also works if another element interferes with the seal button.
const envelopeSceneForInput = document.getElementById("envelopeScene");
if (envelopeSceneForInput) {
  envelopeSceneForInput.addEventListener("click", (event) => {
    if (!letterHasOpened) window.openAnniversaryLetter();
  }, true);
  envelopeSceneForInput.addEventListener("pointerup", (event) => {
    if (!letterHasOpened && event.pointerType !== "mouse") window.openAnniversaryLetter();
  }, true);
}

if (musicButton) {
  musicButton.addEventListener("click", () => {
    if (!anniversaryAudio) return;
    if (!anniversaryAudio.paused) {
      anniversaryAudio.pause();
      setMusicButton(false);
    } else {
      playChorus();
    }
  });
}

if (anniversaryAudio) {
  anniversaryAudio.addEventListener("timeupdate", () => {
    if (anniversaryAudio.currentTime >= chorusEnd) {
      anniversaryAudio.pause();
      anniversaryAudio.currentTime = chorusEnd;
      setMusicButton(false);
    }
  });
  anniversaryAudio.addEventListener("ended", () => setMusicButton(false));
  anniversaryAudio.addEventListener("pause", () => setMusicButton(false));
}


// Gentle, slowly rising hearts in the background.
const heartsLayer = document.getElementById("floatingHearts");
const heartSymbols = ["♡", "♥", "❤", "ღ"];
const heartColors = ["#ff9fc9", "#ffc2dc", "#f47eae", "#ffd8e8"];
for (let i = 0; i < 16; i++) {
  const heart = document.createElement("span");
  heart.className = "float-heart";
  heart.textContent = heartSymbols[i % heartSymbols.length];
  heart.style.setProperty("--left", `${Math.random() * 100}%`);
  heart.style.setProperty("--heart-size", `${12 + Math.random() * 17}px`);
  heart.style.setProperty("--heart-duration", `${19 + Math.random() * 19}s`);
  heart.style.setProperty("--heart-delay", `${-Math.random() * 35}s`);
  heart.style.setProperty("--heart-drift", `${-35 + Math.random() * 70}px`);
  heart.style.setProperty("--heart-opacity", `${0.22 + Math.random() * 0.3}`);
  heart.style.setProperty("--heart-color", heartColors[i % heartColors.length]);
  heartsLayer.appendChild(heart);
}
