const taskForm = document.getElementById('form')
const taskInput = document.getElementById('input')
const taskList = document.getElementById('todos')

const savedTasks = JSON.parse(localStorage.getItem('todos'))

if (savedTasks) {
    savedTasks.forEach(task => addItem(task))
}

taskForm.addEventListener('submit', (e) => {
    e.preventDefault()
    addItem()
})

function addItem(task) {
    let label = taskInput.value

    if (task) {
        label = task.text
    }

    if (label) {
        const item = document.createElement('li')
        if (task && task.completed) {
            item.classList.add('completed')
        }

        item.innerText = label

        item.addEventListener('click', () => {
            item.classList.toggle('completed')
            syncStorage()
        })

        item.addEventListener('contextmenu', (e) => {
            e.preventDefault()
            item.remove()
            syncStorage()
        })

        taskList.appendChild(item)

        taskInput.value = ''

        syncStorage()
    }
}

function syncStorage() {
    const items = document.querySelectorAll('li')

    const tasks = []

    items.forEach(item => {
        tasks.push({
            text: item.innerText,
            completed: item.classList.contains('completed')
        })
    })

    localStorage.setItem('todos', JSON.stringify(tasks))
}
