const tagsContainer = document.getElementById('tags')
const inputArea = document.getElementById('textarea')

inputArea.focus()

function addHighlight(el) {
    el.classList.add('highlight')
}

function removeHighlight(el) {
    el.classList.remove('highlight')
}

function getRandomTag() {
    const allTags = document.querySelectorAll('.tag')
    return allTags[Math.floor(Math.random() * allTags.length)]
}

function buildTags(input) {
    const items = input.split(',').filter(item => item.trim() !== '').map(item => item.trim())

    tagsContainer.innerHTML = ''

    items.forEach(item => {
        const tagEl = document.createElement('span')
        tagEl.classList.add('tag')
        tagEl.innerText = item
        tagsContainer.appendChild(tagEl)
    })
}

function randomSelect() {
    const cycles = 30

    const ticker = setInterval(() => {
        const picked = getRandomTag()

        if (picked !== undefined) {
            addHighlight(picked)

            setTimeout(() => {
                removeHighlight(picked)
            }, 100)
        }
    }, 100)

    setTimeout(() => {
        clearInterval(ticker)

        setTimeout(() => {
            const winner = getRandomTag()

            addHighlight(winner)
        }, 100)

    }, cycles * 100)
}

inputArea.addEventListener('keyup', (e) => {
    buildTags(e.target.value)

    if (e.key === 'Enter') {
        setTimeout(() => {
            e.target.value = ''
        }, 10)

        randomSelect()
    }
})
