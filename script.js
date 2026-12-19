console.log("Welcome to Student Placement Tracker!");

function updateProgress(skill) {
    const tasks = document.querySelectorAll(
        '.task[data-skill="' + skill + '"]'
    );

    const completed = Array.from(tasks).filter(
        task => task.checked
    ).length;

    const percentage = Math.round(
        (completed / tasks.length) * 100
    );

    document.getElementById(skill + '-progress').textContent =
        percentage + '%';

    document.getElementById(skill + '-bar').value = percentage;

    const allTasks = document.querySelectorAll('.task');

    const allCompleted = Array.from(allTasks).filter(
        task => task.checked
    ).length;

    const overallPercentage = Math.round(
        (allCompleted / allTasks.length) * 100
    );

    document.getElementById('overall-progress').textContent =
        overallPercentage + '%';

    document.getElementById('overall-bar').value =
        overallPercentage;
}

// Save and restore checkbox progress
document.querySelectorAll('.task').forEach((task, index) => {
    const key = task.dataset.skill + '-' + index;

    task.checked = localStorage.getItem(key) === 'true';

    task.addEventListener('change', function () {
        localStorage.setItem(key, this.checked);
        updateProgress(this.dataset.skill);
    });
});
// Save checkbox progress
document.querySelectorAll('.task').forEach(task => {
    const saved = localStorage.getItem(task.dataset.skill + '-' + task.nextSibling.textContent.trim());

    if (saved === 'true') {
        task.checked = true;
    }

    task.addEventListener('change', function () {
        const key = this.dataset.skill + '-' + this.nextSibling.textContent.trim();
        localStorage.setItem(key, this.checked);
    });
});

// Update progress after loading saved data
['c', 'python', 'java', 'html', 'css'].forEach(skill => {
    updateProgress(skill);
});

function saveAnswers() {
    localStorage.setItem("answer1", document.getElementById("answer1").value);
    localStorage.setItem("answer2", document.getElementById("answer2").value);
    localStorage.setItem("answer3", document.getElementById("answer3").value);

    document.getElementById("save-message").textContent =
        "Your answers have been saved successfully!";
}

window.addEventListener("DOMContentLoaded", function () {
    document.getElementById("answer1").value = localStorage.getItem("answer1") || "";
    document.getElementById("answer2").value = localStorage.getItem("answer2") || "";
    document.getElementById("answer3").value = localStorage.getItem("answer3") || "";
});

let speakingTime = 60;
let speakingInterval = null;

function startTimer() {
    if (speakingInterval !== null || speakingTime <= 0) return;

    document.getElementById("timer-message").textContent = "";

    speakingInterval = setInterval(function () {
        speakingTime--;

        let minutes = Math.floor(speakingTime / 60);
        let seconds = speakingTime % 60;

        document.getElementById("timer").textContent =
            String(minutes).padStart(2, "0") + ":" +
            String(seconds).padStart(2, "0");

        if (speakingTime <= 0) {
            clearInterval(speakingInterval);
            speakingInterval = null;

            document.getElementById("timer-message").textContent =
                "Time is up! Great job!";
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(speakingInterval);
    speakingInterval = null;
}

function resetTimer() {
    clearInterval(speakingInterval);
    speakingInterval = null;
    speakingTime = 60;

    document.getElementById("timer").textContent = "01:00";
    document.getElementById("timer-message").textContent = "";
}


function checkQuiz() {
    const answers = {
        q1: "b",
        q2: "b",
        q3: "a",
        q4: "b",
        q5: "c"
    };

    let score = 0;
    let feedback = "";

    for (let question in answers) {
        const selected = document.querySelector(
            'input[name="' + question + '"]:checked'
        );

        if (selected && selected.value === answers[question]) {
            score++;
            feedback += question.toUpperCase() + ": Correct!<br>";
        } else {
            feedback += question.toUpperCase() +
                ": Wrong. Correct answer: " +
                answers[question].toUpperCase() + "<br>";
        }
    }

    document.getElementById("quiz-result").innerHTML =
        "Your Score: " + score + " / 5<br>" + feedback;

    if (score === 5) {
        document.getElementById("quiz-result").innerHTML +=
            "Excellent! Perfect Score!";
    } else {
        document.getElementById("quiz-result").innerHTML +=
            "Keep practicing. You can improve!";
    }
}

let quizTime = 120;
let quizInterval = null;

function startQuizTimer() {
    if (quizInterval !== null || quizTime <= 0) return;

    quizInterval = setInterval(function () {
        quizTime--;

        let minutes = Math.floor(quizTime / 60);
        let seconds = quizTime % 60;

        document.getElementById("quiz-timer").textContent =
            String(minutes).padStart(2, "0") + ":" +
            String(seconds).padStart(2, "0");

        if (quizTime <= 0) {
            clearInterval(quizInterval);
            quizInterval = null;
            checkQuiz();
            document.getElementById("quiz-result").textContent +=
                " Time is up!";
        }
    }, 1000);
}

function resetQuiz() {
    clearInterval(quizInterval);
    quizInterval = null;

    quizTime = 120;

    document.getElementById("quiz-timer").textContent = "02:00";
    document.getElementById("quiz-result").textContent = "";

    document.getElementById("quiz-form").reset();
}

