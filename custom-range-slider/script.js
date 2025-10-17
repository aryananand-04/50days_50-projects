const slider = document.getElementById('range')

// Maps a value from one numeric range to another
const remap = (num, inMin, inMax, outMin, outMax) => {
    return (num - inMin) * (outMax - outMin) / (inMax - inMin) + outMin
}

slider.addEventListener('input', (e) => {
    const val = +e.target.value
    const tooltip = e.target.nextElementSibling

    const trackWidth = getComputedStyle(e.target).getPropertyValue('width')
    const tipWidth = getComputedStyle(tooltip).getPropertyValue('width')

    const trackPx = +trackWidth.substring(0, trackWidth.length - 2)
    const tipPx = +tipWidth.substring(0, tipWidth.length - 2)

    const maxVal = +e.target.max
    const minVal = +e.target.min

    const pos = val * (trackPx / maxVal) - tipPx / 2 + remap(val, minVal, maxVal, 10, -10)

    tooltip.style.left = `${pos}px`

    tooltip.innerHTML = val
})
