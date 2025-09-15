import './style.css'
import { setupMetronome } from './counter.ts'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div class="card">
    <button id="counter" type="button"></button>
  </div>
`

setupMetronome(document.querySelector<HTMLButtonElement>('#counter')!)
