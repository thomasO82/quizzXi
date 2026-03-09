const questions = [
    {
        question: "quelle est la couleur de la mer",
        responses: ["bleu", "vert", "violet", "rouge"],
        goodAnswer: "bleu"
    },
    {
        question: "quelle est la meilleur promo de Ri7",
        responses: ["alpha", "beta", "kappa", "xi"],
        goodAnswer: "kappa"
    },
    {
        question: "quelle est le meilleur aliment naturel ?",
        responses: ["tartiflette", "concombre", "carotte", "courgette"],
        goodAnswer: "tartiflette"
    }
]
const questionContainer = document.querySelector('#questionContainer')
const scoreContainer = document.querySelector("#scoreContainer")
let score = 0
let indexQuestion = 0


function displayQuestion() {
    questionContainer.textContent = ""
    const questionTitle = document.createElement('h2')
    questionTitle.textContent = questions[indexQuestion].question
    questionContainer.appendChild(questionTitle)
    displayResponses()
}

function displayResponses() {

    const respContainer = document.createElement('div')
    questionContainer.appendChild(respContainer)
    questions[indexQuestion].responses.forEach(response => {
        const para = document.createElement('p')
        para.textContent = response
        respContainer.appendChild(para)
        para.addEventListener('click', function () {
            checkAnswer(para.textContent)

        })
    });
}

function checkAnswer(response) {
    if (response == questions[indexQuestion].goodAnswer) {
        score++
        scoreContainer.textContent = "Score : " + score

    }
    indexQuestion++
    if (indexQuestion >= questions.length) {
        end()
    } else {
        displayQuestion()
    }
}

function end() {
    questionContainer.textContent = ""
    const title = document.createElement('h2')
    title.textContent = "quizz trerminé"
    questionContainer.appendChild(title)
    const btnrestart = document.createElement('button')
    btnrestart.textContent = "recommencer"
    questionContainer.appendChild(btnrestart)
    btnrestart.addEventListener("click", function(){
        restart() 
    })
}

function restart() {
    score = 0
    indexQuestion = 0
    scoreContainer.textContent = "Score : " + score
    displayQuestion()
}

displayQuestion()
