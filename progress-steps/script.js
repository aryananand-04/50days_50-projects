const progressBar = document.getElementById('progress')
const btnPrev = document.getElementById('prev')
const btnNext = document.getElementById('next')
const stepCircles = document.querySelectorAll('.circle')

let activeStep = 1

btnNext.addEventListener('click', () => {
    activeStep++

    if (activeStep > stepCircles.length) {
        activeStep = stepCircles.length
    }

    refreshUI()
})

btnPrev.addEventListener('click', () => {
    activeStep--

    if (activeStep < 1) {
        activeStep = 1
    }

    refreshUI()
})

function refreshUI() {
    stepCircles.forEach((step, idx) => {
        if (idx < activeStep) {
            step.classList.add('active')
        } else {
            step.classList.remove('active')
        }
    })

    const activeItems = document.querySelectorAll('.active')

    progressBar.style.width = (activeItems.length - 1) / (stepCircles.length - 1) * 100 + '%'

    if (activeStep === 1) {
        btnPrev.disabled = true
    } else if (activeStep === stepCircles.length) {
        btnNext.disabled = true
    } else {
        btnPrev.disabled = false
        btnNext.disabled = false
    }
}
