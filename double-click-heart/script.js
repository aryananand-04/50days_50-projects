const imageEl = document.querySelector('.loveMe')
const countEl = document.querySelector('#times')

let lastClick = 0
let likeCount = 0

imageEl.addEventListener('click', (e) => {
    if (lastClick === 0) {
        lastClick = new Date().getTime()
    } else {
        if ((new Date().getTime() - lastClick) < 800) {
            spawnHeart(e)
            lastClick = 0
        } else {
            lastClick = new Date().getTime()
        }
    }
})

const spawnHeart = (e) => {
    const icon = document.createElement('i')
    icon.classList.add('fas')
    icon.classList.add('fa-heart')

    const clickX = e.clientX
    const clickY = e.clientY

    const offsetLeft = e.target.offsetLeft
    const offsetTop = e.target.offsetTop

    const relX = clickX - offsetLeft
    const relY = clickY - offsetTop

    icon.style.top = `${relY}px`
    icon.style.left = `${relX}px`

    imageEl.appendChild(icon)

    countEl.innerHTML = ++likeCount

    setTimeout(() => icon.remove(), 1000)
}
