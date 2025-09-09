const cards = document.querySelectorAll('.box')

window.addEventListener('scroll', revealCards)

revealCards()

function revealCards() {
    const threshold = window.innerHeight / 5 * 4

    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top

        if (cardTop < threshold) {
            card.classList.add('show')
        } else {
            card.classList.remove('show')
        }
    })
}
