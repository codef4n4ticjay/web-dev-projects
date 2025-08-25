const jokeBox = document.getElementById("jokeBox");
const newJokeBtn = document.getElementById("newJoke");
const saveJokeBtn = document.getElementById("saveJoke");
const savedJokesEl = document.getElementById("savedJokes");

let currentJoke = "";
let savedJokes = JSON.parse(localStorage.getItem("jokes")) || [];

// Show saved jokes on load
renderSavedJokes();

// Random joke list (simple for now)
const jokes = [
  "Why don’t skeletons fight each other? They don’t have the guts!",
  "I told my wife she was drawing her eyebrows too high. She looked surprised.",
  "Why don’t programmers like nature? Too many bugs.",
  "Parallel lines have so much in common. It’s a shame they’ll never meet."
];

// Get a new random joke
newJokeBtn.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * jokes.length);
  currentJoke = jokes[randomIndex];
  jokeBox.textContent = currentJoke;
});

// Save current joke
saveJokeBtn.addEventListener("click", () => {
  if (currentJoke && !savedJokes.includes(currentJoke)) {
    savedJokes.push(currentJoke);
    localStorage.setItem("jokes", JSON.stringify(savedJokes));
    renderSavedJokes();
  }
});

// Render saved jokes list
function renderSavedJokes() {
  savedJokesEl.innerHTML = "";
  savedJokes.forEach(joke => {
    const li = document.createElement("li");
    li.textContent = joke;
    savedJokesEl.appendChild(li);
  });
}

