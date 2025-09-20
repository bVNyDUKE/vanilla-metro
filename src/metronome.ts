const TWELVE_OCLOCK = -Math.PI/2;
const FULL_CIRCLE = Math.PI * 1.5 - TWELVE_OCLOCK;
let count = TWELVE_OCLOCK;

let bpm = 120;
let bps = bpm / 60;
let playing = false;
let start = 0;

export function setupMetronome() {
  drawMainCircle();
  drawControlButton();
}

function getCtx(selector: string){
  let canvas = document.querySelector<HTMLCanvasElement>(selector)!;
  let ctx = canvas.getContext("2d")!;
  return ctx;
}

function drawMainCircle(){
  let ctx = getCtx("#mask")
  ctx.strokeStyle = "white";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(320, 335, 300, 0, Math.PI *2);
  ctx.stroke();
}

function drawControlButton(){
  const element = document.querySelector<HTMLButtonElement>("#play")!;
  const togglePlay = () => {
    playing = !playing;
    element.innerHTML = playing ? "Pause" : "Play";
    if(playing){drawProgress()};
  };
  element.innerHTML = "Play"
  element.addEventListener('click', () => togglePlay());
}

function drawProgress(){
  let ctx = getCtx("#progress");
  ctx.strokeStyle = "orange";
  ctx.lineWidth = 10;

  requestAnimationFrame((timestamp) => {
    if(!playing) return;

    const elapsed = timestamp - start;
    start = timestamp;
    count += getIncrement(bps, elapsed);
    if(count > Math.PI * 1.5){
      count = TWELVE_OCLOCK;
      ctx.clearRect(0, 0, 640, 670);
    }
    ctx.beginPath();
    ctx.arc(320, 335, 300, TWELVE_OCLOCK, count);
    ctx.stroke();
    drawProgress();
  });
}

function getIncrement(bps: number, elapsed: number){
  const radiansPerMs = FULL_CIRCLE / (bps * 1_000);
  const increment = elapsed * radiansPerMs;
  return increment;
}
