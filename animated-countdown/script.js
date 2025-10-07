const numSpans = document.querySelectorAll('.nums span')
const countdownEl = document.querySelector('.counter')
const endScreen = document.querySelector('.final')
const replayBtn = document.querySelector('#replay')

startCountdown()

function resetDisplay() {
  countdownEl.classList.remove('hide')
  endScreen.classList.remove('show')

  numSpans.forEach((span) => {
    span.classList.value = ''
  })

  numSpans[0].classList.add('in')
}

function startCountdown() {
  numSpans.forEach((span, idx) => {
    const lastIdx = numSpans.length - 1

    span.addEventListener('animationend', (e) => {
      if (e.animationName === 'goIn' && idx !== lastIdx) {
        span.classList.remove('in')
        span.classList.add('out')
      } else if (e.animationName === 'goOut' && span.nextElementSibling) {
        span.nextElementSibling.classList.add('in')
      } else {
        countdownEl.classList.add('hide')
        endScreen.classList.add('show')
      }
    })
  })
}

replayBtn.addEventListener('click', () => {
  resetDisplay()
  startCountdown()
})
