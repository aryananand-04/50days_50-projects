const counterEls = document.querySelectorAll('.counter')

counterEls.forEach(el => {
    el.innerText = '0'

    const tick = () => {
        const goal = +el.getAttribute('data-target')
        const current = +el.innerText

        const step = goal / 200

        if (current < goal) {
            el.innerText = `${Math.ceil(current + step)}`
            setTimeout(tick, 1)
        } else {
            el.innerText = goal
        }
    }

    tick()
})
