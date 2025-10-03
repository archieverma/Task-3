// Quiz Logic
function checkAnswer(answer) {
    if (answer === 8) {
        document.getElementById("quizResult").innerHTML = "✅ Correct!";
    } else {
        document.getElementById("quizResult").innerHTML = "❌ Wrong, try again!";
    }
    }

    // API Fetch Logic
    async function getJoke() {
    try {
        let response = await fetch("https://official-joke-api.appspot.com/random_joke");
        let data = await response.json();
        document.getElementById("joke").innerHTML = data.setup + " - " + data.punchline;
    } catch (error) {
        document.getElementById("joke").innerHTML = "⚠️ Failed to fetch joke!";
    }
    }