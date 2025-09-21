const FULL_BAR = -Math.PI/2;
const FULL_CIRCLE = Math.PI * 1.5 - FULL_BAR;
const FULL_BEAT = FULL_BAR / 4;

let barCount = FULL_BAR;
let beatCount = FULL_BEAT;

let bpm = 60;
let bps = bpm / 60;
let beatsPerMeasure = 4;
let radiansPerMs = FULL_CIRCLE / ((1_000 / bps) * beatsPerMeasure);
let playing = false;
let wasPaused = false;

let barStart: number;
let beatStart: number;

let ac: AudioContext;
let gainNode: GainNode;

export function setupMetronome() {
  drawMainCircle();
  const ctx = initProgress();
  drawControlButton(ctx);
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

function initProgress(){
  let ctx = getCtx("#progress");
  ctx.strokeStyle = "orange";
  ctx.lineWidth = 10;
  return ctx;
}

function drawControlButton(ctx: CanvasRenderingContext2D){
  const element = document.querySelector<HTMLButtonElement>("#play")!;

  const togglePlay = () => {
    playing = !playing;
    if(playing){
      element.innerHTML = "Pause";
      ac = new AudioContext();
      gainNode = ac.createGain();
      gainNode.connect(ac.destination);

      startMetronome(ctx)
    } else {
      barStart = 0;
      beatStart = 0;
      element.innerHTML = "Play"
    };
  };

  element.innerHTML = "Play"
  element.addEventListener('click', togglePlay);
}

function startMetronome(ctx: CanvasRenderingContext2D){
  requestAnimationFrame((timestamp) => {
    if(!playing){
      wasPaused = true;
      return;
    };
    if(wasPaused){
      barStart = timestamp;
      beatStart = timestamp;
      wasPaused = false;
    }

    const fullBarComplete = barProgress(ctx, timestamp)
    if(fullBarComplete){
      playBarNote();
    }
    const beatComplete = beatProgress(timestamp);
    if(beatComplete && !fullBarComplete){
      playBeatNote();
    }
    startMetronome(ctx);
  });
}

function barProgress(ctx: CanvasRenderingContext2D, timestamp: number){
  barStart ??= timestamp;
  const elapsed = timestamp - barStart;
  barStart = timestamp;
  barCount += elapsed * radiansPerMs;
  if(barCount > Math.PI * 1.5){
    barCount = FULL_BAR;
    ctx.clearRect(0, 0, 640, 670);
    return true;
  }
  ctx.beginPath();
  ctx.arc(320, 335, 300, FULL_BAR, barCount);
  ctx.stroke();
}

function beatProgress(timestamp: number){
    beatStart ??= timestamp;
    const elapsed = timestamp - beatStart;
    beatStart = timestamp;
    beatCount += elapsed * radiansPerMs;
    if(beatCount > (Math.PI * 1.5) / 4){
      beatCount = FULL_BEAT;
      return true;
    }
}

function playBarNote(){
  playTone(3520);
}

function playBeatNote(){
  playTone(1760);
}

function playTone(freq: number){
  const osc = ac.createOscillator();
  osc.connect(gainNode);

  osc.type = "sine";
  osc.frequency.value = freq;
  osc.start();
  osc.stop(ac.currentTime + 0.1)
}
