const allScreens = document.querySelectorAll('.screen')
const insectBtns = document.querySelectorAll('.choose-insect-btn')
const startBtn = document.getElementById('start-btn')
const gameArea = document.getElementById('game-container')
const timerEl = document.getElementById('time')
const scoreEl = document.getElementById('score')
const msgEl = document.getElementById('message')
let elapsed = 0
let tally = 0
let chosenInsect = {}

startBtn.addEventListener('click', () => allScreens[0].classList.add('up'))

insectBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const img = btn.querySelector('img')
        const src = img.getAttribute('src')
        const alt = img.getAttribute('alt')
        chosenInsect = { src, alt }
        allScreens[1].classList.add('up')
        setTimeout(spawnInsect, 1000)
        beginGame()
    })
})

function getRandomPosition() {
    const width = window.innerWidth
    const height = window.innerHeight
    const x = Math.random() * (width - 200) + 100
    const y = Math.random() * (height - 200) + 100
    return { x, y }
}

function tickTimer() {
    let m = Math.floor(elapsed / 60)
    let s = elapsed % 60
    m = m < 10 ? `0${m}` : m
    s = s < 10 ? `0${s}` : s
    timerEl.innerHTML = `Time: ${m}:${s}`
    elapsed++
}

function beginGame() {
    setInterval(tickTimer, 1000)
}

function spawnInsect() {
    const bug = document.createElement('div')
    bug.classList.add('insect')
    const { x, y } = getRandomPosition()
    bug.style.top = `${y}px`
    bug.style.left = `${x}px`
    bug.innerHTML = `<img src="${chosenInsect.src}" alt="${chosenInsect.alt}" style="transform: rotate(${Math.random() * 360}deg)" />`

    bug.addEventListener('click', catchBug)

    gameArea.appendChild(bug)
}

function addMoreInsects() {
    setTimeout(spawnInsect, 1000)
    setTimeout(spawnInsect, 1500)
}

function incrementScore() {
    tally++
    if (tally > 19) {
        msgEl.classList.add('visible')
    }
    scoreEl.innerHTML = `Score: ${tally}`
}

function catchBug() {
    incrementScore()
    this.classList.add('caught')
    setTimeout(() => this.remove(), 2000)
    addMoreInsects()
}
