const openNavBtn = document.querySelector('.open-btn')
const closeNavBtn = document.querySelector('.close-btn')
const navPanels = document.querySelectorAll('.nav')

openNavBtn.addEventListener('click', () => {
    navPanels.forEach(panel => panel.classList.add('visible'))
})

closeNavBtn.addEventListener('click', () => {
    navPanels.forEach(panel => panel.classList.remove('visible'))
})
