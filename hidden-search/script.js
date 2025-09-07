const searchBox = document.querySelector('.search')
const searchBtn = document.querySelector('.btn')
const searchInput = document.querySelector('.input')

searchBtn.addEventListener('click', () => {
    searchBox.classList.toggle('active')
    searchInput.focus()
})
