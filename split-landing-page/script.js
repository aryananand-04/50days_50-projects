const panelLeft = document.querySelector('.left')
const panelRight = document.querySelector('.right')
const wrapper = document.querySelector('.container')

panelLeft.addEventListener('mouseenter', () => wrapper.classList.add('hover-left'))
panelLeft.addEventListener('mouseleave', () => wrapper.classList.remove('hover-left'))

panelRight.addEventListener('mouseenter', () => wrapper.classList.add('hover-right'))
panelRight.addEventListener('mouseleave', () => wrapper.classList.remove('hover-right'))
