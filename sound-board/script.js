const audioClips = ['applause', 'boo', 'gasp', 'tada', 'victory', 'wrong']

function stopAllAudio() {
    audioClips.forEach(clip => {
        const audioEl = document.getElementById(clip)

        audioEl.pause()
        audioEl.currentTime = 0
    })
}

audioClips.forEach(clip => {
    const soundBtn = document.createElement('button')
    soundBtn.classList.add('btn')

    soundBtn.innerText = clip

    soundBtn.addEventListener('click', () => {
        stopAllAudio()

        document.getElementById(clip).play()
    })

    document.getElementById('buttons').appendChild(soundBtn)
})
