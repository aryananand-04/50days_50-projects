const rippleBtns = document.querySelectorAll('.ripple')

rippleBtns.forEach(btn => {
    btn.addEventListener('click', function (e) {
        const clickX = e.pageX
        const clickY = e.pageY

        const btnTop = e.target.offsetTop
        const btnLeft = e.target.offsetLeft

        const relX = clickX - btnLeft
        const relY = clickY - btnTop

        const ripple = document.createElement('span')
        ripple.classList.add('circle')
        ripple.style.top = relY + 'px'
        ripple.style.left = relX + 'px'

        this.appendChild(ripple)

        setTimeout(() => ripple.remove(), 500)
    })
})
