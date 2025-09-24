const draggable = document.querySelector('.fill')
const dropZones = document.querySelectorAll('.empty')
const pageBody = document.body

pageBody.addEventListener('dragstart', onDragStart)
pageBody.addEventListener('dragend', onDragEnd)

for (const zone of dropZones) {
    zone.addEventListener('dragover', onDragOver)
    zone.addEventListener('dragenter', onDragEnter)
    zone.addEventListener('dragleave', onDragLeave)
    zone.addEventListener('drop', onDrop)
}

function onDragStart(e) {
    if (!e.target.classList.contains('fill')) {
        e.preventDefault()
        return
    }
    draggable.className += ' hold'
    setTimeout(() => draggable.className = 'invisible', 0)
}

function onDragEnd() {
    draggable.className = 'fill'
}

function onDragOver(e) {
    e.preventDefault()
}

function onDragEnter(e) {
    e.preventDefault()
    this.className += ' hovered'
}

function onDragLeave() {
    this.className = 'empty'
}

function onDrop() {
    this.className = 'empty'
    this.append(draggable)
}
