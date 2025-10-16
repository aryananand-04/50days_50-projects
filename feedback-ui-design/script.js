const ratingOptions = document.querySelectorAll('.rating')
const ratingsBox = document.querySelector('.ratings-container')
const submitBtn = document.querySelector('#send')
const panelEl = document.querySelector('#panel')
let chosenRating = 'Satisfied'

function clearActive() {
    for (let i = 0; i < ratingOptions.length; i++) {
        ratingOptions[i].classList.remove('active')
    }
}

ratingsBox.addEventListener('click', (e) => {
    if (e.target.parentNode.classList.contains('rating') && e.target.nextElementSibling) {
        clearActive()
        e.target.parentNode.classList.add('active')
        chosenRating = e.target.nextElementSibling.innerHTML
    } else if (
        e.target.parentNode.classList.contains('rating') &&
        e.target.previousSibling &&
        e.target.previousElementSibling.nodeName === 'IMG'
    ) {
        clearActive()
        e.target.parentNode.classList.add('active')
        chosenRating = e.target.innerHTML
    }
})

submitBtn.addEventListener('click', (e) => {
    panelEl.innerHTML = `
        <i class="fas fa-heart"></i>
        <strong>Thank You!</strong>
        <br>
        <strong>Your rating: ${chosenRating}</strong>
        <p>We appreciate your feedback and will use it to improve our support</p>
    `
})
