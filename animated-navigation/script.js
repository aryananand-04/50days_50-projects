const menuBtn = document.getElementById('toggle')
const navbar = document.getElementById('nav')

menuBtn.addEventListener('click', () => navbar.classList.toggle('active'))
