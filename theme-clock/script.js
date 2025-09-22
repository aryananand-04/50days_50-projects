const hourHand = document.querySelector('.hour')
const minuteHand = document.querySelector('.minute')
const secondHand = document.querySelector('.second')
const timeDisplay = document.querySelector('.time')
const dateDisplay = document.querySelector('.date')
const themeBtn = document.querySelector('.toggle')

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

// Maps a value from one numeric range to another
const mapRange = (num, inMin, inMax, outMin, outMax) => {
    return (num - inMin) * (outMax - outMin) / (inMax - inMin) + outMin
}

themeBtn.addEventListener('click', (e) => {
    const htmlEl = document.querySelector('html')
    if (htmlEl.classList.contains('dark')) {
        htmlEl.classList.remove('dark')
        e.target.innerHTML = 'Dark Mode'
    } else {
        htmlEl.classList.add('dark')
        e.target.innerHTML = 'Light Mode'
    }
})

function updateClock() {
    const now = new Date()
    const month = now.getMonth()
    const day = now.getDay()
    const date = now.getDate()
    const hours = now.getHours()
    const hours12 = hours >= 13 ? hours % 12 : hours
    const minutes = now.getMinutes()
    const seconds = now.getSeconds()
    const ampm = hours >= 12 ? 'PM' : 'AM'

    hourHand.style.transform = `translate(-50%, -100%) rotate(${mapRange(hours12, 0, 12, 0, 360)}deg)`
    minuteHand.style.transform = `translate(-50%, -100%) rotate(${mapRange(minutes, 0, 60, 0, 360)}deg)`
    secondHand.style.transform = `translate(-50%, -100%) rotate(${mapRange(seconds, 0, 60, 0, 360)}deg)`

    timeDisplay.innerHTML = `${hours12}:${minutes < 10 ? `0${minutes}` : minutes} ${ampm}`
    dateDisplay.innerHTML = `${dayNames[day]}, ${monthNames[month]} <span class="circle">${date}</span>`
}

updateClock()

setInterval(updateClock, 1000)
