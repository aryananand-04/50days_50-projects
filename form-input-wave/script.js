const formLabels = document.querySelectorAll('.form-control label')

formLabels.forEach(lbl => {
    lbl.innerHTML = lbl.innerText
        .split('')
        .map((char, idx) => `<span style="transition-delay:${idx * 50}ms">${char}</span>`)
        .join('')
})
