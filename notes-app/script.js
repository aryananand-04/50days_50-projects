const newNoteBtn = document.getElementById('add')

const savedNotes = JSON.parse(localStorage.getItem('notes'))

if (savedNotes) {
    savedNotes.forEach(noteText => createNote(noteText))
}

newNoteBtn.addEventListener('click', () => createNote())

function saveToStorage() {
    const textAreas = document.querySelectorAll('textarea')

    const noteContents = []

    textAreas.forEach(area => noteContents.push(area.value))

    localStorage.setItem('notes', JSON.stringify(noteContents))
}

function createNote(text = '') {
    const noteEl = document.createElement('div')
    noteEl.classList.add('note')

    noteEl.innerHTML = `
    <div class="tools">
        <button class="edit"><i class="fas fa-edit"></i></button>
        <button class="delete"><i class="fas fa-trash-alt"></i></button>
    </div>

    <div class="main ${text ? "" : "hidden"}"></div>
    <textarea class="${text ? "hidden" : ""}"></textarea>
    `

    const editBtn = noteEl.querySelector('.edit')
    const deleteBtn = noteEl.querySelector('.delete')
    const previewArea = noteEl.querySelector('.main')
    const inputArea = noteEl.querySelector('textarea')

    inputArea.value = text
    previewArea.innerHTML = marked(text)

    deleteBtn.addEventListener('click', () => {
        noteEl.remove()

        saveToStorage()
    })

    editBtn.addEventListener('click', () => {
        previewArea.classList.toggle('hidden')
        inputArea.classList.toggle('hidden')
    })

    inputArea.addEventListener('input', (e) => {
        const { value } = e.target

        previewArea.innerHTML = marked(value)

        saveToStorage()
    })

    document.body.appendChild(noteEl)
}
