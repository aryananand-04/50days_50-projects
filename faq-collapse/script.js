const faqToggles = document.querySelectorAll('.faq-toggle')

faqToggles.forEach(btn => {
    btn.addEventListener('click', () => {
        btn.parentNode.classList.toggle('active')
    })
})
