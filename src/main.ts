import './style.css'
import { setupMetronome } from './metronome.ts'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div class="metronome">
    <div class="card">
      <canvas id="mask" width="640" height="670"></canvas>
      <canvas id="progress" width="640" height="670"></canvas>
    </div>
    <button id="counter" type="button"></button>
  </div>
`

setupMetronome(document.querySelector<HTMLButtonElement>('#counter')!)
