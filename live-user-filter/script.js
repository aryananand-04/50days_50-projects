const listEl = document.getElementById('result')
const searchBox = document.getElementById('filter')
const userItems = []

loadUsers()

searchBox.addEventListener('input', (e) => applyFilter(e.target.value))

async function loadUsers() {
    const res = await fetch('https://randomuser.me/api?results=50')

    const { results } = await res.json()

    listEl.innerHTML = ''

    results.forEach(user => {
        const row = document.createElement('li')

        userItems.push(row)

        row.innerHTML = `
            <img src="${user.picture.large}" alt="${user.name.first}">
            <div class="user-info">
                <h4>${user.name.first} ${user.name.last}</h4>
                <p>${user.location.city}, ${user.location.country}</p>
            </div>
        `

        listEl.appendChild(row)
    })
}

function applyFilter(query) {
    userItems.forEach(item => {
        if (item.innerText.toLowerCase().includes(query.toLowerCase())) {
            item.classList.remove('hide')
        } else {
            item.classList.add('hide')
        }
    })
}
