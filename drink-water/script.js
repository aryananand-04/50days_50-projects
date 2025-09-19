const glassEls = document.querySelectorAll('.cup-small')
const litersDisplay = document.getElementById('liters')
const fillBar = document.getElementById('percentage')
const remainedBox = document.getElementById('remained')

updateMainCup()

glassEls.forEach((glass, idx) => {
    glass.addEventListener('click', () => markGlasses(idx))
})

function markGlasses(idx) {
    if (idx === 7 && glassEls[idx].classList.contains('full')) idx--
    else if (glassEls[idx].classList.contains('full') && !glassEls[idx].nextElementSibling.classList.contains('full')) {
        idx--
    }

    glassEls.forEach((glass, i) => {
        if (i <= idx) {
            glass.classList.add('full')
        } else {
            glass.classList.remove('full')
        }
    })

    updateMainCup()
}

function updateMainCup() {
    const filledCount = document.querySelectorAll('.cup-small.full').length
    const totalCount = glassEls.length

    if (filledCount === 0) {
        fillBar.style.visibility = 'hidden'
        fillBar.style.height = 0
    } else {
        fillBar.style.visibility = 'visible'
        fillBar.style.height = `${filledCount / totalCount * 330}px`
        fillBar.innerText = `${filledCount / totalCount * 100}%`
    }

    if (filledCount === totalCount) {
        remainedBox.style.visibility = 'hidden'
        remainedBox.style.height = 0
    } else {
        remainedBox.style.visibility = 'visible'
        litersDisplay.innerText = `${2 - (250 * filledCount / 1000)}L`
    }
}
