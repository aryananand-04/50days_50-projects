const sliderWrap = document.querySelector('.slider-container')
const rightPanel = document.querySelector('.right-slide')
const leftPanel = document.querySelector('.left-slide')
const btnUp = document.querySelector('.up-button')
const btnDown = document.querySelector('.down-button')
const totalSlides = rightPanel.querySelectorAll('div').length

let currentIndex = 0

leftPanel.style.top = `-${(totalSlides - 1) * 100}vh`

btnUp.addEventListener('click', () => navigate('up'))
btnDown.addEventListener('click', () => navigate('down'))

const navigate = (direction) => {
    const containerHeight = sliderWrap.clientHeight
    if (direction === 'up') {
        currentIndex++
        if (currentIndex > totalSlides - 1) {
            currentIndex = 0
        }
    } else if (direction === 'down') {
        currentIndex--
        if (currentIndex < 0) {
            currentIndex = totalSlides - 1
        }
    }

    rightPanel.style.transform = `translateY(-${currentIndex * containerHeight}px)`
    leftPanel.style.transform = `translateY(${currentIndex * containerHeight}px)`
}
