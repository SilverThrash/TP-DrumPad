let isRecording = false;
let isPlaying = false;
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
        if (isPlaying === true) {
            return;
        } else {
        selectedPad.classList.toggle('playing');
        isRecording = !isRecording;
            if (isRecording === true) {
                startTime = Date.now();
                recordedSequence = [];
            }
        return;
    }} else if (pressedKey === 'p') {
       if (isRecording === true || recordedSequence.length === 0 || isPlaying === true) {
        return;
       } else {
        selectedPad.classList.add('playing');
        playSequence();
       }
        return;
    } 
    else {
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
    }
})

document.addEventListener('keyup', (e) => { 
    let releasedKey = e.key.toLowerCase();
    let selectedPad = document.querySelector(`.key[data-key="${releasedKey}"]`);
    if (!selectedPad || `${releasedKey}` === "r" || `${releasedKey}` === "p") {
        return;
    }

    selectedPad.classList.remove('playing');
 })

 function suonaTasto(tasto) {
    document.dispatchEvent(new KeyboardEvent('keydown', {key: tasto}));
    setTimeout (() => {
    document.dispatchEvent(new KeyboardEvent('keyup', {key: tasto}));
    }, 300);
 }

async function playSequence() {
    isPlaying = true;
    let promises = recordedSequence.map((item) =>
     { return new Promise ((resolve) => {
    setTimeout(() => {
        suonaTasto(item.key);
    }, item.time);
    setTimeout(() => {
     resolve(); 
   }, item.time + 300);
});
     });
     await Promise.all(promises);
     let playButton = document.querySelector('.key[data-key="p"]');
     playButton.classList.remove('playing');
     isPlaying = false;
}

