const outputEl = document.getElementById('result')
const lengthInput = document.getElementById('length')
const uppercaseCheck = document.getElementById('uppercase')
const lowercaseCheck = document.getElementById('lowercase')
const numbersCheck = document.getElementById('numbers')
const symbolsCheck = document.getElementById('symbols')
const generateBtn = document.getElementById('generate')
const copyBtn = document.getElementById('clipboard')

const charGenerators = {
    lower: getLower,
    upper: getUpper,
    number: getNumber,
    symbol: getSymbol
}

function getLower() {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 97)
}

function getUpper() {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 65)
}

function getNumber() {
    return String.fromCharCode(Math.floor(Math.random() * 10) + 48)
}

function getSymbol() {
    const chars = '!@#$%^&*(){}[]=<>/,.'
    return chars[Math.floor(Math.random() * chars.length)]
}

copyBtn.addEventListener('click', () => {
    const pw = outputEl.innerText
    if (!pw) {
        return
    }
    navigator.clipboard.writeText(pw)
    alert('Password copied to clipboard!')
})

generateBtn.addEventListener('click', () => {
    const len = +lengthInput.value
    const wantLower = lowercaseCheck.checked
    const wantUpper = uppercaseCheck.checked
    const wantNumber = numbersCheck.checked
    const wantSymbol = symbolsCheck.checked

    outputEl.innerText = buildPassword(wantLower, wantUpper, wantNumber, wantSymbol, len)
})

function buildPassword(lower, upper, number, symbol, length) {
    let result = ''
    const activeCount = lower + upper + number + symbol
    const activeTypes = [{lower}, {upper}, {number}, {symbol}].filter(item => Object.values(item)[0])

    if (activeCount === 0) {
        return ''
    }

    for (let i = 0; i < length; i += activeCount) {
        activeTypes.forEach(type => {
            const key = Object.keys(type)[0]
            result += charGenerators[key]()
        })
    }

    return result.slice(0, length)
}
