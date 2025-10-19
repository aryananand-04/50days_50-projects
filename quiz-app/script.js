const questions = [
    {
        question: "Which language runs in a web browser?",
        a: "Java",
        b: "C",
        c: "Python",
        d: "JavaScript",
        correct: "d",
    },
    {
        question: "What does CSS stand for?",
        a: "Central Style Sheets",
        b: "Cascading Style Sheets",
        c: "Cascading Simple Sheets",
        d: "Cars SUVs Sailboats",
        correct: "b",
    },
    {
        question: "What does HTML stand for?",
        a: "Hypertext Markup Language",
        b: "Hypertext Markdown Language",
        c: "Hyperloop Machine Language",
        d: "Helicopters Terminals Motorboats Lamborginis",
        correct: "a",
    },
    {
        question: "What year was JavaScript launched?",
        a: "1996",
        b: "1995",
        c: "1994",
        d: "none of the above",
        correct: "b",
    },
]

const quizEl = document.getElementById('quiz')
const choices = document.querySelectorAll('.answer')
const questionText = document.getElementById('question')
const optA = document.getElementById('a_text')
const optB = document.getElementById('b_text')
const optC = document.getElementById('c_text')
const optD = document.getElementById('d_text')
const confirmBtn = document.getElementById('submit')

let questionIndex = 0
let points = 0

showQuestion()

function clearChoices() {
    choices.forEach(choice => choice.checked = false)
}

function getAnswer() {
    let chosen

    choices.forEach(choice => {
        if (choice.checked) {
            chosen = choice.id
        }
    })

    return chosen
}

function showQuestion() {
    clearChoices()

    const current = questions[questionIndex]

    questionText.innerText = current.question
    optA.innerText = current.a
    optB.innerText = current.b
    optC.innerText = current.c
    optD.innerText = current.d
}

confirmBtn.addEventListener('click', () => {
    const selected = getAnswer()

    if (selected) {
        if (selected === questions[questionIndex].correct) {
            points++
        }

        questionIndex++

        if (questionIndex < questions.length) {
            showQuestion()
        } else {
            quizEl.innerHTML = `
                <h2>You got ${points}/${questions.length} correct answers</h2>

                <button onclick="location.reload()">Try Again</button>
            `
        }
    }
})
