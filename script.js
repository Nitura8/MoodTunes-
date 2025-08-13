
const moods = {
    "Happy": ["Happy Song 1", "Happy Song 2", "Happy Song 3"],
    "Sad": ["Sad Song 1", "Sad Song 2", "Sad Song 3"],
    "Energetic": ["Energetic Song 1", "Energetic Song 2", "Energetic Song 3"],
    "Relaxed": ["Relaxed Song 1", "Relaxed Song 2", "Relaxed Song 3"]
};

const moodButtons = document.querySelectorAll(".mood");
const songsList = document.getElementById("songs");
const historyList = document.getElementById("moodHistory");
const themeToggle = document.getElementById("themeToggle");

// Load existing history
let moodHistory = JSON.parse(localStorage.getItem("moodHistory")) || [];
renderHistory();

moodButtons.forEach(button => {
    button.addEventListener("click", () => {
        const mood = button.dataset.mood;
        showPlaylist(mood);
        saveMood(mood);
    });
});

function showPlaylist(mood) {
    songsList.innerHTML = "";
    moods[mood].forEach(song => {
        const li = document.createElement("li");
        li.textContent = song;
        songsList.appendChild(li);
    });
}

function saveMood(mood) {
    const date = new Date().toLocaleDateString();
    moodHistory.push({ mood, date });
    localStorage.setItem("moodHistory", JSON.stringify(moodHistory));
    renderHistory();
}

function renderHistory() {
    historyList.innerHTML = "";
    moodHistory.forEach(entry => {
        const li = document.createElement("li");
        li.textContent = `${entry.date}: ${entry.mood}`;
        historyList.appendChild(li);
    });
}

// Dark mode toggle
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});
