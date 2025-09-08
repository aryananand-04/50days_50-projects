const loadingLabel = document.querySelector('.loading-text')
const background = document.querySelector('.bg')

let progress = 0

let timer = setInterval(applyBlur, 30)

// Maps a value from one numeric range to another
const mapRange = (val, fromMin, fromMax, toMin, toMax) => {
  return ((val - fromMin) * (toMax - toMin)) / (fromMax - fromMin) + toMin
}

function applyBlur() {
  progress++

  if (progress > 99) {
    clearInterval(timer)
  }

  loadingLabel.innerText = `${progress}%`
  loadingLabel.style.opacity = mapRange(progress, 0, 100, 1, 0)
  background.style.filter = `blur(${mapRange(progress, 0, 100, 30, 0)}px)`
}
