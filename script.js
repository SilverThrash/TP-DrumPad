document.addEventListener('keydown', (e) => {
    if (e.repeat === true) {
        return;
    }

    let pressedKey = e.key.toLowerCase();
    let selectedPad = document.querySelector(`.key[data-key="${pressedKey}"]`);

    if (!selectedPad) {
        return;
    }

    selectedPad.classList.add('playing');

    let selectedAudio = document.querySelector(`audio[data-key="${pressedKey}"]`);
    if (!selectedAudio) {
        return;
    }
    
    selectedAudio.currentTime = 0;
    selectedAudio.play();
    
})

document.addEventListener('keyup', (e) => { 
    let releasedKey = e.key.toLowerCase();
    let selectedPad = document.querySelector(`.key[data-key="${releasedKey}"]`);
    if (!selectedPad) {
        return;
    }

    selectedPad.classList.remove('playing');
 })