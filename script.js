const gameRounds = [
    { lisa: "lisa1.jpg", lena: "lena1.jpg" },
    { lisa: "lisa2.jpg", lena: "lena2.jpg" },
    { lisa: "lisa3.jpg", lena: "lena3.jpg" },
    { lisa: "lisa4.jpg", lena: "lena4.jpg" },
    { lisa: "lisa5.jpg", lena: "lena5.jpg" },
    { lisa: "lisa6.jpg", lena: "lena6.jpg" },
    { lisa: "lisa7.jpg", lena: "lena7.jpg" },
    { lisa: "lisa8.jpg", lena: "lena8.jpg" },
    { lisa: "lisa9.jpg", lena: "lena9.jpg" }
];

let currentRound = 0;
let scoreLisa = 0;
let scoreLena = 0;

const landingScreen = document.getElementById("landingScreen");
const gameScreen = document.getElementById("gameScreen");
const resultsScreen = document.getElementById("resultsScreen");

const imgLisa = document.getElementById("imgLisa");
const imgLena = document.getElementById("imgLena");
const roundIndicator = document.getElementById("roundIndicator");

const lisaCountEl = document.getElementById("lisaCount");
const lenaCountEl = document.getElementById("lenaCount");
const resultNarrativeEl = document.getElementById("resultNarrative");

function startGame() {
    landingScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");
    loadRound(0);
}

function loadRound(index) {
    const round = gameRounds[index];
    imgLisa.src = round.lisa;
    imgLena.src = round.lena;

    if (roundIndicator) {
        roundIndicator.textContent = `Round ${index + 1} of ${gameRounds.length}`;
    }
}

function handleChoice(selection) {
    if (selection === "Lisa") {
        scoreLisa++;
    } else {
        scoreLena++;
    }

    currentRound++;

    if (currentRound < gameRounds.length) {
        loadRound(currentRound);
    } else {
        showResults();
    }
}

function showResults() {
    gameScreen.classList.add("hidden");
    resultsScreen.classList.remove("hidden");

    lisaCountEl.textContent = scoreLisa;
    lenaCountEl.textContent = scoreLena;

    const lisaPercentage = Math.round((scoreLisa / gameRounds.length) * 100);

    if (scoreLisa > scoreLena) {
        resultNarrativeEl.innerHTML = `
            <strong>✨ You favor Lisa's Aesthetic (${lisaPercentage}%)! 🎀</strong><br>
            Out of ${gameRounds.length} choices, you lean toward sweet coquette bows, elegant details, and soft pink style!
        `;
    } else if (scoreLena > scoreLisa) {
        resultNarrativeEl.innerHTML = `
            <strong>✨ You favor Lena's Aesthetic (${100 - lisaPercentage}%)! 🌸</strong><br>
            Out of ${gameRounds.length} choices, you lean toward dreamy fairycore, cozy pastel layers, and relaxed aesthetic pairs!
        `;
    } else {
        resultNarrativeEl.innerHTML = `
            <strong>✨ You're a Perfect 50/50 Mix! 💖</strong><br>
            You picked Lisa ${scoreLisa} times and Lena ${scoreLena} times! You love combining both style vibes equally!
        `;
    }
}

function restartGame() {
    currentRound = 0;
    scoreLisa = 0;
    scoreLena = 0;

    resultsScreen.classList.add("hidden");
    landingScreen.classList.remove("hidden");
}