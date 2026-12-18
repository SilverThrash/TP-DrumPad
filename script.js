let isRecording = false;
let startTime = 0;
let recordedSequence = [];

document.addEventListener('keydown', (e) => {
    if (e.repeat === true) {
        return;
    }

    let pressedKey = e.key.toLowerCase();
    let selectedPad = document.querySelector(`.key[data-key="${pressedKey}"]`);

    if (!selectedPad) {
        return;
    }

    if (pressedKey === 'r') {
        selectedPad.classList.toggle('playing');
        isRecording = !isRecording;
            if (isRecording === true) {
                startTime = Date.now();
                recordedSequence = [];
            }
        return;
    } else {
    selectedPad.classList.add('playing');
    }

    let selectedAudio = document.querySelector(`audio[data-key="${pressedKey}"]`);
    if (!selectedAudio) {
        return;
    }
    
    selectedAudio.currentTime = 0;
    selectedAudio.play();

    if (isRecording) {
        recordedSequence.push({key: pressedKey, time: Date.now() - startTime});
        console.log(recordedSequence);
    }
})

document.addEventListener('keyup', (e) => { 
    let releasedKey = e.key.toLowerCase();
    let selectedPad = document.querySelector(`.key[data-key="${releasedKey}"]`);
    if (!selectedPad || `${releasedKey}` === "r") {
        return;
    }

    selectedPad.classList.remove('playing');
 })

