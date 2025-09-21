const pageBody = document.body
const slideEls = document.querySelectorAll('.slide')
const prevBtn = document.getElementById('left')
const nextBtn = document.getElementById('right')

let currentSlide = 0

nextBtn.addEventListener('click', () => {
  currentSlide++

  if (currentSlide > slideEls.length - 1) {
    currentSlide = 0
  }

  syncBodyBackground()
  showCurrentSlide()
})

prevBtn.addEventListener('click', () => {
  currentSlide--

  if (currentSlide < 0) {
    currentSlide = slideEls.length - 1
  }

  syncBodyBackground()
  showCurrentSlide()
})

syncBodyBackground()

function syncBodyBackground() {
  pageBody.style.backgroundImage = slideEls[currentSlide].style.backgroundImage
}

function showCurrentSlide() {
  slideEls.forEach((slide) => slide.classList.remove('active'))

  slideEls[currentSlide].classList.add('active')
}
