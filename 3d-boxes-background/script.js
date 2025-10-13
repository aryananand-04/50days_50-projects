const gridEl = document.getElementById('boxes')
const toggleBtn = document.getElementById('btn')

toggleBtn.addEventListener('click', () => gridEl.classList.toggle('big'))

function buildGrid() {
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const cell = document.createElement('div')
      cell.classList.add('box')
      cell.style.backgroundPosition = `${-col * 125}px ${-row * 125}px`
      gridEl.appendChild(cell)
    }
  }
}

buildGrid()
