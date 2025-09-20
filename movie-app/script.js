const API_URL = 'https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=3fd2be6f0c70a2a598f084ddfb75487c&page=1'
const IMG_PATH = 'https://image.tmdb.org/t/p/w1280'
const SEARCH_API = 'https://api.themoviedb.org/3/search/movie?api_key=3fd2be6f0c70a2a598f084ddfb75487c&query="'

const mainEl = document.getElementById('main')
const searchForm = document.getElementById('form')
const searchInput = document.getElementById('search')

loadMovies(API_URL)

async function loadMovies(url) {
    const res = await fetch(url)
    const data = await res.json()

    renderMovies(data.results)
}

function getRatingClass(score) {
    if (score >= 8) {
        return 'green'
    } else if (score >= 5) {
        return 'orange'
    } else {
        return 'red'
    }
}

function renderMovies(movies) {
    mainEl.innerHTML = ''

    movies.forEach((movie) => {
        const { title, poster_path, vote_average, overview } = movie

        const card = document.createElement('div')
        card.classList.add('movie')

        card.innerHTML = `
            <img src="${IMG_PATH + poster_path}" alt="${title}">
            <div class="movie-info">
          <h3>${title}</h3>
          <span class="${getRatingClass(vote_average)}">${vote_average}</span>
            </div>
            <div class="overview">
          <h3>Overview</h3>
          ${overview}
        </div>
        `
        mainEl.appendChild(card)
    })
}

searchForm.addEventListener('submit', (e) => {
    e.preventDefault()

    const query = searchInput.value

    if (query && query !== '') {
        loadMovies(SEARCH_API + query)

        searchInput.value = ''
    } else {
        window.location.reload()
    }
})
