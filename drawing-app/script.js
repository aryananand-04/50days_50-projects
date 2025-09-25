const canvasEl = document.getElementById('canvas')
const increaseSizeBtn = document.getElementById('increase')
const decreaseSizeBtn = document.getElementById('decrease')
const sizeLabel = document.getElementById('size')
const colorPicker = document.getElementById('color')
const clearBtn = document.getElementById('clear')

const ctx = canvasEl.getContext('2d')

let brushSize = 10
let drawing = false
colorPicker.value = 'black'
let activeColor = colorPicker.value
let curX
let curY

canvasEl.addEventListener('mousedown', (e) => {
    drawing = true

    curX = e.offsetX
    curY = e.offsetY
})

document.addEventListener('mouseup', (e) => {
    drawing = false

    curX = undefined
    curY = undefined
})

canvasEl.addEventListener('mousemove', (e) => {
    if (drawing) {
        const newX = e.offsetX
        const newY = e.offsetY

        paintDot(newX, newY)
        paintLine(curX, curY, newX, newY)

        curX = newX
        curY = newY
    }
})

function paintDot(x, y) {
    ctx.beginPath()
    ctx.arc(x, y, brushSize, 0, Math.PI * 2)
    ctx.fillStyle = activeColor
    ctx.fill()
}

function paintLine(x1, y1, x2, y2) {
    ctx.beginPath()
    ctx.moveTo(x1, y1)
    ctx.lineTo(x2, y2)
    ctx.strokeStyle = activeColor
    ctx.lineWidth = brushSize * 2
    ctx.stroke()
}

function refreshSizeDisplay() {
    sizeLabel.innerText = brushSize
}

increaseSizeBtn.addEventListener('click', () => {
    brushSize += 5

    if (brushSize > 50) {
        brushSize = 50
    }

    refreshSizeDisplay()
})

decreaseSizeBtn.addEventListener('click', () => {
    brushSize -= 5

    if (brushSize < 5) {
        brushSize = 5
    }

    refreshSizeDisplay()
})

colorPicker.addEventListener('change', (e) => activeColor = e.target.value)

clearBtn.addEventListener('click', () => ctx.clearRect(0, 0, canvasEl.width, canvasEl.height))
