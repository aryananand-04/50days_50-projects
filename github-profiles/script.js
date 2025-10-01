const GITHUB_API = 'https://api.github.com/users/'

const mainEl = document.getElementById('main')
const searchForm = document.getElementById('form')
const searchInput = document.getElementById('search')

async function fetchUser(username) {
    try {
        const { data } = await axios(GITHUB_API + username)

        buildUserCard(data)
        fetchRepos(username)
    } catch (err) {
        if (err.response.status == 404) {
            showError('No profile found for this username')
        }
    }
}

async function fetchRepos(username) {
    try {
        const { data } = await axios(GITHUB_API + username + '/repos?sort=created')

        renderRepos(data)
    } catch (err) {
        showError('Unable to load repositories')
    }
}

function buildUserCard(user) {
    const displayName = user.name || user.login
    const bio = user.bio ? `<p>${user.bio}</p>` : ''
    const html = `
    <div class="card">
    <div>
      <img src="${user.avatar_url}" alt="${user.name}" class="avatar">
    </div>
    <div class="user-info">
      <h2>${displayName}</h2>
      ${bio}
      <ul>
        <li>${user.followers} <strong>Followers</strong></li>
        <li>${user.following} <strong>Following</strong></li>
        <li>${user.public_repos} <strong>Repos</strong></li>
      </ul>

      <div id="repos"></div>
    </div>
  </div>
    `
    mainEl.innerHTML = html
}

function showError(msg) {
    const html = `
        <div class="card">
            <h1>${msg}</h1>
        </div>
    `

    mainEl.innerHTML = html
}

function renderRepos(repos) {
    const reposBox = document.getElementById('repos')

    repos
        .slice(0, 5)
        .forEach(repo => {
            const link = document.createElement('a')
            link.classList.add('repo')
            link.href = repo.html_url
            link.target = '_blank'
            link.innerText = repo.name

            reposBox.appendChild(link)
        })
}

searchForm.addEventListener('submit', (e) => {
    e.preventDefault()

    const username = searchInput.value

    if (username) {
        fetchUser(username)

        searchInput.value = ''
    }
})
