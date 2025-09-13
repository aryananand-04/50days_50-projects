const jokeDisplay = document.getElementById('joke')
const fetchBtn = document.getElementById('jokeBtn')

fetchBtn.addEventListener('click', fetchJoke)

fetchJoke()

async function fetchJoke() {
  const options = {
    headers: {
      Accept: 'application/json',
    },
  }

  const response = await fetch('https://icanhazdadjoke.com', options)

  const result = await response.json()

  jokeDisplay.innerHTML = result.joke
}
