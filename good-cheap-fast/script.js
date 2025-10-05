const allToggles = document.querySelectorAll('.toggle')
const goodBox = document.querySelector('#good')
const cheapBox = document.querySelector('#cheap')
const fastBox = document.querySelector('#fast')

allToggles.forEach(toggle => toggle.addEventListener('change', (e) => enforceRule(e.target)))

function enforceRule(selected) {
    if (goodBox.checked && cheapBox.checked && fastBox.checked) {
        if (goodBox === selected) {
            fastBox.checked = false
        }

        if (cheapBox === selected) {
            goodBox.checked = false
        }

        if (fastBox === selected) {
            cheapBox.checked = false
        }
    }
}
