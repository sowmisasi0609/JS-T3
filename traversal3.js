const questions = [
    { q: "What is 2 + 2?", options: ["3", "4", "5", "6"], answer: "4" },
    { q: "Capital of France?", options: ["Paris", "Rome", "London", "Berlin"], answer: "Paris" },
    { q: "Color of sky?", options: ["Blue", "Green", "Red", "Yellow"], answer: "Blue" }
];

let currentIndex = sessionStorage.getItem("currentIndex");
currentIndex = currentIndex ? parseInt(currentIndex) : 0;

let score = JSON.parse(localStorage.getItem("score")) || 0;


function loadQuestion() {
    if(currentIndex >= questions.length){
        document.getElementById("quiz-container").style.display = "none";
        document.getElementById("result").textContent = `Quiz completed! Score: ${score}/${questions.length}`;
        localStorage.setItem("score", score);
        sessionStorage.removeItem("currentIndex");
        return;
    }

    const q = questions[currentIndex];
    document.getElementById("question").textContent = q.q;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = ""; // clear previous options

    q.options.forEach(opt => {
        const btn = document.createElement("button");
        btn.textContent = opt;
        btn.onclick = function() {
            highlightSelection(this);
        };
        optionsDiv.appendChild(btn);
    });
}

// Highlight selected answer
function highlightSelection(btn) {
    const buttons = document.querySelectorAll("#options button");
    buttons.forEach(b => b.style.backgroundColor = "");
    btn.style.backgroundColor = "lightblue";
    sessionStorage.setItem("selectedAnswer", btn.textContent);
}

// Go to next question
function nextQuestion() {
    const selected = sessionStorage.getItem("selectedAnswer");
    if(selected === questions[currentIndex].answer){
        score++;
    }

    localStorage.setItem("score", score);
    sessionStorage.removeItem("selectedAnswer");

    currentIndex++;
    sessionStorage.setItem("currentIndex", currentIndex);

    loadQuestion();
}

// Initial load
loadQuestion();
