let timer = document.getElementById("timer");
let quoteDisplay = document.getElementById("quoteDisplay");
let quoteInput = document.getElementById("quoteInput");
let result = document.getElementById("result");
let submitBtn = document.getElementById("submitBtn");
let resetBtn = document.getElementById("resetBtn");
let spinner = document.getElementById('spinner');

let randomText = "";
let startSeconds = 0;
let intervalId = null;

let timeCount = document.getElementById("timeCount");

function clearTimer() {
    startSeconds = 0;
    clearInterval(intervalId);
    intervalId = null;
    timeCount.textContent = 0;
}

function startTimer() {
    startSeconds++;
    timeCount.textContent = startSeconds;
}

function setTimeAndShow() {
    clearTimer();
    intervalId = setInterval(startTimer, 1000);
}

function generateRandomText() {
    const url = "https://apis.ccbp.in/random-quote";
    const options = {
        method: "GET"
    };
    spinner.classList.remove("d-none");
    quoteDisplay.classList.add("d-none");
    result.textContent = "";
    quoteInput.value = "";

    fetch(url, options)
        .then(response => response.json())
        .then(jsonData => {
            randomText = jsonData.content;
            spinner.classList.add("d-none");
            quoteDisplay.classList.remove("d-none");
            quoteDisplay.textContent = randomText;
            timeCount.textContent = 0;
            setTimeAndShow();
        })
        .catch(error => {
            spinner.classList.add("d-none");
            quoteDisplay.classList.remove("d-none");
            quoteDisplay.textContent = "Error fetching text.";
            timer.textContent = "";
            console.error(error);
        });
}

function resetRandomText() {
    clearTimer();
    generateRandomText();
}

function checkContent() {
    const inputText = quoteInput.value.trim();
    if (inputText === randomText) {
        result.textContent = `You typed in ${startSeconds} Seconds`;
        timer.textContent = "Great!";
        clearTimer();
    } else {
        result.textContent = "You typed an incorrect sentence.";
    }
}

submitBtn.addEventListener('click', checkContent);
resetBtn.addEventListener('click', resetRandomText);
quoteDisplay.addEventListener("contextmenu", function(e) {
    e.preventDefault();
});

// Initialize on load
generateRandomText();