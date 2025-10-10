const pokeGrid = document.getElementById('poke-container')
const TOTAL_POKEMON = 150
const typeColors = {
    fire: '#FDDFDF',
    grass: '#DEFDE0',
    electric: '#FCF7DE',
    water: '#DEF3FD',
    ground: '#f4e7da',
    rock: '#d5d5d4',
    fairy: '#fceaff',
    poison: '#98d7a5',
    bug: '#f8d5a3',
    dragon: '#97b3e6',
    psychic: '#eaeda1',
    flying: '#F5F5F5',
    fighting: '#E6E0D4',
    normal: '#F5F5F5'
}

const knownTypes = Object.keys(typeColors)

const loadPokedex = async () => {
    for (let i = 1; i <= TOTAL_POKEMON; i++) {
        await loadPokemon(i)
    }
}

const loadPokemon = async (id) => {
    const url = `https://pokeapi.co/api/v2/pokemon/${id}`
    const res = await fetch(url)
    const data = await res.json()
    renderCard(data)
}

const renderCard = (pokemon) => {
    const card = document.createElement('div')
    card.classList.add('pokemon')

    const displayName = pokemon.name[0].toUpperCase() + pokemon.name.slice(1)
    const paddedId = pokemon.id.toString().padStart(3, '0')

    const pokeTypes = pokemon.types.map(t => t.type.name)
    const matchedType = knownTypes.find(t => pokeTypes.indexOf(t) > -1)
    const bgColor = typeColors[matchedType]

    card.style.backgroundColor = bgColor

    card.innerHTML = `
    <div class="img-container">
        <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png"" alt="${displayName}">
    </div>
    <div class="info">
        <span class="number">#${paddedId}</span>
        <h3 class="name">${displayName}</h3>
        <small class="type">Type: <span>${matchedType}</span> </small>
    </div>
    `

    pokeGrid.appendChild(card)
}

loadPokedex()
