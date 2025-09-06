const openBtn = document.getElementById('open')
const closeBtn = document.getElementById('close')
const wrapper = document.querySelector('.container')

openBtn.addEventListener('click', () => wrapper.classList.add('show-nav'))

closeBtn.addEventListener('click', () => wrapper.classList.remove('show-nav'))
