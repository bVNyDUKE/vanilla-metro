const TWELVE_OCLOCK = -Math.PI/2;
const FULL_CIRCLE = Math.PI * 1.5 - TWELVE_OCLOCK;

let count = TWELVE_OCLOCK;
let bpm = 170;
let bps = bpm / 60;
let beatsPerMeasure = 4;
let radiansPerMs = FULL_CIRCLE / ((1_000 / bps) * beatsPerMeasure);
let playing = false;
let wasPaused = false;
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
    if(playing){
      element.innerHTML = "Pause";
      drawProgress()
    } else {
      start = 0;
      element.innerHTML = "Play"
    };
  };
  element.innerHTML = "Play"
  element.addEventListener('click', () => togglePlay());
}

function drawProgress(){
  let ctx = getCtx("#progress");
  ctx.strokeStyle = "orange";
  ctx.lineWidth = 10;

  requestAnimationFrame((timestamp) => {
    if(!playing){
      wasPaused = true;
      return;
    };

    if(wasPaused){
      start = timestamp;
      wasPaused = false;
    }

    const elapsed = timestamp - start;
    start = timestamp;
    count += elapsed * radiansPerMs;
    if(count > Math.PI * 1.5){
      playTone()
      count = TWELVE_OCLOCK;
      ctx.clearRect(0, 0, 640, 670);
    }
    ctx.beginPath();
    ctx.arc(320, 335, 300, TWELVE_OCLOCK, count);
    ctx.stroke();
    drawProgress();
  });
}

const ac = new AudioContext();
const gainNode = ac.createGain();
gainNode.connect(ac.destination);


function playTone(){
  const osc = ac.createOscillator();
  osc.connect(gainNode);
  osc.type = "sine";
  osc.frequency.value = 38.89087296526011 * 6;

  osc.start();
  setTimeout(() => osc.stop(), 200);
}
