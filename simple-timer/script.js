const btnReset = document.querySelector('#reset')
const btnPlay = document.querySelector('#play')
const displayEl = document.querySelector('#timer')
const rootEl = document.querySelector(':root')

const DURATION = 60
let isRunning = false
let remaining = DURATION
displayEl.innerText = toTimeString(DURATION)

const countdown = setInterval(tick, 1000)

btnPlay.addEventListener('click', () => {
  isRunning = !isRunning
  btnPlay.classList.toggle('play')
  btnPlay.classList.toggle('bg-green-500')
  const icon = btnPlay.querySelector('i')
  icon.classList.toggle('fa-play')
  icon.classList.toggle('fa-pause')
})

btnReset.addEventListener('click', resetTimer)

function toTimeString(secs) {
  const mins = Math.floor(secs / 60)
  const remainder = secs % 60
  return `${mins.toString().padStart(2, '0')}:${remainder.toString().padStart(2, '0')}`
}

function getDegrees() {
  return `${360 - (remaining / DURATION) * 360}deg`
}

function tick() {
  if (isRunning) {
    remaining -= 1
    if (remaining <= 0) {
      clearInterval(countdown)
      resetTimer()
    }

    displayEl.innerText = toTimeString(remaining)
    rootEl.style.setProperty('--degrees', getDegrees())
  }
}

function resetTimer() {
  isRunning = false
  btnPlay.classList.remove('play')
  btnPlay.classList.remove('bg-green-500')
  const icon = btnPlay.querySelector('i')
  icon.classList.remove('fa-pause')
  icon.classList.add('fa-play')
  remaining = DURATION
  displayEl.innerText = toTimeString(DURATION)
  rootEl.style.setProperty('--degrees', '0deg')
}
