const displayEl = document.getElementById('text')
const speedInput = document.getElementById('speed')
const phrase = 'We Love Programming!'
let charIdx = 1
let delay = 300 / speedInput.value

type()

function type() {
    displayEl.innerText = phrase.slice(0, charIdx)

    charIdx++

    if (charIdx > phrase.length) {
        charIdx = 1
    }

    setTimeout(type, delay)
}

speedInput.addEventListener('input', (e) => delay = 300 / e.target.value)
