const track = document.getElementById('imgs')
const btnLeft = document.getElementById('left')
const btnRight = document.getElementById('right')

const slides = document.querySelectorAll('#imgs img')

let position = 0

let autoPlay = setInterval(advance, 2000)

function advance() {
    position++
    updatePosition()
}

function updatePosition() {
    if (position > slides.length - 1) {
        position = 0
    } else if (position < 0) {
        position = slides.length - 1
    }

    track.style.transform = `translateX(${-position * 500}px)`
}

function restartAutoPlay() {
    clearInterval(autoPlay)
    autoPlay = setInterval(advance, 2000)
}

btnRight.addEventListener('click', () => {
    position++
    updatePosition()
    restartAutoPlay()
})

btnLeft.addEventListener('click', () => {
    position--
    updatePosition()
    restartAutoPlay()
})
