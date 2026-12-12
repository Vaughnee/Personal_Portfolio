// SOUNDS
const hoverSound = document.querySelector('.hover-sound');
const clickSound = document.querySelector('.click-sound');

hoverSoundFx(document.querySelector('.js-about'));
hoverSoundFx(document.querySelector('.js-portfolio'));
hoverSoundFx(document.querySelector('.js-contact'));

clickSoundFx(document.querySelector('js-about'));
clickSoundFx(document.querySelector('.js-portfolio'));
clickSoundFx(document.querySelector('.js-contact'));

function hoverSoundFx(event) {
    event.addEventListener('mouseenter', () => {
        hoverSound.currentTime = 0;
        hoverSound.play();
    })
}

function clickSoundFx(event) {
    event.addEventListener('click', () => {
        clickSound.currentTime = 0;
        clickSound.play();
    })
}

