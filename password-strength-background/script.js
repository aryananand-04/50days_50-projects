const pwInput = document.getElementById('password')
const bgEl = document.getElementById('background')

pwInput.addEventListener('input', (e) => {
  const typed = e.target.value
  const charCount = typed.length
  const blurAmount = 20 - charCount * 2
  bgEl.style.filter = `blur(${blurAmount}px)`
})
