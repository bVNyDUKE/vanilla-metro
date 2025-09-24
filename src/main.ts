import './style.css'

///CONSTANTS
const FULL_BAR = -Math.PI/2;
const FULL_CIRCLE = Math.PI * 1.5 - FULL_BAR;
const FULL_BEAT = FULL_BAR / 4;

///AUDIO HANDLING
let ac: AudioContext;
let gainNode: GainNode;

function initAudio(){
  ac = new AudioContext();
  gainNode = ac.createGain();
  gainNode.connect(ac.destination);
}

function playTone(freq: number){
  const osc = ac.createOscillator();
  osc.connect(gainNode);

  osc.type = "sine";
  osc.frequency.value = freq;
  osc.start();
  osc.stop(ac.currentTime + 0.1)
}

function playBarNote(){
  playTone(3520);
}

function playBeatNote(){
  playTone(1760);
}

///STATE
let barCount = FULL_BAR;
let beatCount = FULL_BEAT;

let barStart: number;
let beatStart: number;

let radiansPerMs = speedFromBpm(100)
let playing = false;
let wasPaused = false;

function speedFromBpm(bpm: number){
  let bps = bpm / 60;
  let beatsPerMeasure = 4;
  let radiansPerMs = FULL_CIRCLE / ((1_000 / bps) * beatsPerMeasure);
  return radiansPerMs;
}

function resetState(){
  barStart = 0;
  beatStart = 0;
  playBtn.innerHTML = "Play"
}

///UI ELEMENTS
const progCtx = initProgress();
const playBtn = document.querySelector<HTMLButtonElement>("#play")!;
const bpmInput = document.querySelector<HTMLInputElement>("#bpm")!;

function setupBpmInput(){
  bpmInput.addEventListener("change", function(){
    playing = false;
    radiansPerMs = speedFromBpm(this.valueAsNumber);
    resetState();
  });
}

function setupPlayButton(){
  const togglePlay = () => {
    playing = !playing;
    if(playing){
      playBtn.innerHTML = "Pause";
      initAudio();
      startMetronome();
    } else {
      resetState();
    };
  };

  playBtn.innerHTML = "Play"
  playBtn.addEventListener('click', togglePlay);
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

//MAIN LOOP
function startMetronome(){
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

    barProgress(timestamp)
    beatProgress(timestamp);
    startMetronome();
  });
}

function barProgress(timestamp: number){
  barStart ??= timestamp;
  const elapsed = timestamp - barStart;
  barStart = timestamp;
  barCount += elapsed * radiansPerMs;
  if(barCount > Math.PI * 1.5){
    barCount = FULL_BAR;
    progCtx.clearRect(0, 0, 640, 670);
    playBarNote();
  }
  progCtx.beginPath();
  progCtx.arc(320, 335, 300, FULL_BAR, barCount);
  progCtx.stroke();
}

function beatProgress(timestamp: number){
  beatStart ??= timestamp;
  const elapsed = timestamp - beatStart;
  beatStart = timestamp;
  beatCount += elapsed * radiansPerMs;
  if(beatCount > (Math.PI * 1.5) / 4){
    beatCount = FULL_BEAT;
    playBeatNote();
  }
}

function setupMetronome() {
  drawMainCircle();
  setupPlayButton();
  setupBpmInput();
}

setupMetronome();
