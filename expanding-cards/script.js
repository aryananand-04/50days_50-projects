const cards = document.querySelectorAll('.panel')

function deactivateAll() {
  cards.forEach(card => card.classList.remove('active'))
}

cards.forEach(card => {
  card.addEventListener('click', () => {
    deactivateAll()
    card.classList.add('active')
  })
})
