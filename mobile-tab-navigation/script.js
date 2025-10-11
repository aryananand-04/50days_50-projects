const panels = document.querySelectorAll('.content')
const tabs = document.querySelectorAll('nav ul li')

tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
        clearPanels()
        clearTabs()

        tab.classList.add('active')
        panels[idx].classList.add('show')
    })
})

function clearPanels() {
    panels.forEach(panel => panel.classList.remove('show'))
}

function clearTabs() {
    tabs.forEach(tab => tab.classList.remove('active'))
}
