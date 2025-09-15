export function setupMetronome(element: HTMLButtonElement) {
  drawMainCircle();
  let interval = drawProgress();
  const togglePlay = () => {
    clearInterval(interval)
  };
  element.innerHTML = `Pause`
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

const twelveOClock = -Math.PI/2;

function drawProgress(){
  let ctx = getCtx("#progress");
  if(!ctx) return;
  ctx.strokeStyle = "orange";
  ctx.lineWidth = 10;

  let count = twelveOClock;
  let interval = 16.66;
  let first = true;
  return setInterval(() => {
    count += 0.01;
    if(count > Math.PI * 1.5){
      console.log('clearing');
      count = twelveOClock;
      ctx.clearRect(0, 0, 640, 670);
    }
    ctx.beginPath();
    ctx.arc(320, 335, 300, twelveOClock, count);
    ctx.stroke();
    first = false;
  }, interval)
}
