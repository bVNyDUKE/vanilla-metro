const twelveOClock = -Math.PI/2;
let count = twelveOClock;
let playing = false;

export function setupMetronome(element: HTMLButtonElement) {
  drawMainCircle();

  const togglePlay = () => {
    playing = !playing;
    element.innerHTML = playing ? "Pause" : "Play";
    if(playing){drawProgress()};
  };

  element.innerHTML = "Play"
  element.addEventListener('click', () => togglePlay());
}

function getCtx(selector: string){
  let canvas = document.querySelector<HTMLCanvasElement>(selector);
  if(!canvas) return;
  let ctx = canvas.getContext("2d");
  if(!ctx) return;
  return ctx;
}

function drawMainCircle(){
  let ctx = getCtx("#mask")
  if(!ctx) return;
  ctx.strokeStyle = "white";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(320, 335, 300, 0, Math.PI *2);
  ctx.stroke();
}

function drawProgress(){
  let ctx = getCtx("#progress");
  if(!ctx) return 0;
  ctx.strokeStyle = "orange";
  ctx.lineWidth = 10;

  requestAnimationFrame(() => {
    count += 0.01;
    if(count > Math.PI * 1.5){
      console.log('clearing');
      count = twelveOClock;
      ctx.clearRect(0, 0, 640, 670);
    }
    ctx.beginPath();
    ctx.arc(320, 335, 300, twelveOClock, count);
    ctx.stroke();
    if(playing){drawProgress()}
  })
}
