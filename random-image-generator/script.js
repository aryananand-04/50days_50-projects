const gallery = document.querySelector('.container')
const unsplashURL = 'https://source.unsplash.com/random/'
const ROW_COUNT = 5

function getRandomDimension() {
    return Math.floor(Math.random() * 10) + 300
}

function getRandomSize() {
    return `${getRandomDimension()}x${getRandomDimension()}`
}

for (let i = 0; i < ROW_COUNT * 3; i++) {
    const photo = document.createElement('img')
    photo.src = `${unsplashURL}${getRandomSize()}`
    gallery.appendChild(photo)
}
