const grid = document.getElementById('container')
const palette = ['#e74c3c', '#8e44ad', '#3498db', '#e67e22', '#2ecc71']
const TILE_COUNT = 500

for (let i = 0; i < TILE_COUNT; i++) {
    const tile = document.createElement('div')
    tile.classList.add('square')

    tile.addEventListener('mouseover', () => applyColor(tile))

    tile.addEventListener('mouseout', () => clearColor(tile))

    grid.appendChild(tile)
}

function pickColor() {
    return palette[Math.floor(Math.random() * palette.length)]
}

function applyColor(el) {
    const color = pickColor()
    el.style.background = color
    el.style.boxShadow = `0 0 2px ${color}, 0 0 10px ${color}`
}

function clearColor(el) {
    el.style.background = '#1d1d1d'
    el.style.boxShadow = '0 0 2px #000'
}
