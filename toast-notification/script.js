const showBtn = document.getElementById('button')
const toastContainer = document.getElementById('toasts')

const alertMessages = [
    'Message One',
    'Message Two',
    'Message Three',
    'Message Four',
]

const alertTypes = ['info', 'success', 'error']

showBtn.addEventListener('click', () => spawnToast())

function pickMessage() {
    return alertMessages[Math.floor(Math.random() * alertMessages.length)]
}

function pickType() {
    return alertTypes[Math.floor(Math.random() * alertTypes.length)]
}

function spawnToast(message = null, type = null) {
    const toast = document.createElement('div')
    toast.classList.add('toast')
    toast.classList.add(type ? type : pickType())

    toast.innerText = message ? message : pickMessage()

    toastContainer.appendChild(toast)

    setTimeout(() => {
        toast.remove()
    }, 3000)
}
