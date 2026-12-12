document.querySelector('.js-techstack-button')
   .addEventListener('click', () => {
    techStackHTML();
   });

document.querySelector('.js-certificates-button')
   .addEventListener('click', () => {
    certificatesHTML();
   });

document.querySelector('.js-projects-button')
   .addEventListener('click', () => {
    projectsHTML();
   });

function techStackHTML() {
    document.querySelector('.js-portfolio-render').innerHTML = `
        <div class="to-be-deleted">
            <h1 class="temp-text-delete">In development (tech stack)</h1>
        </div>
        <div class="projects-button-container">
            <button class="js-see-less-button see-less-button">See less</button>
        </div>
    `;

    document.querySelector('.js-see-less-button')
       .addEventListener('click', () => {
        disableJsRender();
       })

    function disableJsRender() {
        document.querySelector('.js-portfolio-render').innerHTML = '';
    }
}

function certificatesHTML() {
    document.querySelector('.js-portfolio-render').innerHTML = `
        <div class="certificates-container">
            <div class="certificates-boxes">Slot 1</div>
            <div class="certificates-boxes">Slot 2</div>
            <div class="certificates-boxes">Slot 3</div>
            <div class="certificates-boxes">Slot 4</div>
            <div class="certificates-boxes">Slot 5</div>
            <div class="certificates-boxes">Slot 6</div>
        </div>
        <div class="projects-button-container">
            <button class="js-see-less-button see-less-button">See less</button>
        </div>
    `;

    document.querySelector('.js-see-less-button')
       .addEventListener('click', () => {
        disableJsRender();
       })

    function disableJsRender() {
        document.querySelector('.js-portfolio-render').innerHTML = '';
    }
}

function projectsHTML() {

    document.querySelector('.js-portfolio-render').innerHTML = `
        <div class="projects-container">
            <div class="projects-container-boxes">ROPASOR</div>
            <div class="projects-container-boxes">CALCULATOR</div>
            <div class="projects-container-boxes">TODO LIST</div>
        </div>
        <div class="projects-button-container">
            <button class="js-see-less-button see-less-button">See less</button>
        </div>
    `;

    document.querySelector('.js-see-less-button')
       .addEventListener('click', () => {
        disableJsRender();
       })

    function disableJsRender() {
        document.querySelector('.js-portfolio-render').innerHTML = '';
    }
}

// SOUND HOVER 
const hoverSound = document.querySelector('.hover-sound');
const clickSound = document.querySelector('.click-sound');
const toggleOnSound = document.querySelector('.sound-on');

const soundBtn = document.querySelector('.sound-button');
const soundIcon = document.querySelector('.sound-icon');

const toggleBtn = document.querySelector('.light-dark-toggle');
const toggleIcon = document.querySelector('.toggle-icon');

// HOVER SOUND 
function hoverSoundFx(event) {
    event.addEventListener('mouseenter', () => {
        if (soundOn) {
            hoverSound.currentTime = 0;
            hoverSound.play();
        }
    })
};

// CLICK SOUND
function clickSoundFx(event) {
    event.addEventListener('click', () => {
        if (soundOn) {
            clickSound.currentTime = 0;
            clickSound.play();
        }
    })
};

// FOR EACH HOVER
function forEachHoverFx(event) {
    event.forEach((event, index) => {
        event.addEventListener('mouseenter', () => {
            if (soundOn) {
                hoverSound.currentTime = 0;
                hoverSound.play();
            }
        })
    })
}

function forEachClickFx(event) {
    event.forEach((event, index) => {
        event.addEventListener('click', () => {
            if (soundOn) {
                clickSound.currentTime = 0;
                clickSound.play();
            }
        })
    })
}

// ICONS and ICONS SOUND

let soundOn = false;

soundBtn.addEventListener('click', () => {
    soundOn = !soundOn;

    if (soundOn) {
        soundIcon.src="icons/sound-on.png";
        toggleOnSound.currentTime = 0.2;
        toggleOnSound.play();
    } else {
        soundIcon.src="icons/sound-off.png";
    }

    if (soundBtn.matches(':hover')) {
        if (soundOn) {
            soundIcon.src="icons/sound-on-hovered.png";
            soundBtn.setAttribute("title", "Turn off sound");
        } else {
            soundIcon.src="icons/sound-off-hovered.png"
            soundBtn.setAttribute("title", "Turn on sound");
        }
    }
});

soundBtn.addEventListener('mouseenter', () => {
    if (soundOn) {
        soundIcon.src="icons/sound-on-hovered.png";
        soundBtn.setAttribute("title", "Turn off sound")
    } else {
        soundIcon.src="icons/sound-off-hovered.png";
        soundBtn.setAttribute("title", "Turn on sound")
    }
});

soundBtn.addEventListener('mouseleave', () => {
    if (soundOn) {
        soundIcon.src="icons/sound-on.png";
    } else {
        soundIcon.src="icons/sound-off.png";
    }
})

// TOGGLE
let toggleOn = true;

// set initial state
toggleIcon.src = "icons/sun.png";
document.body.classList.add("light-theme");

toggleBtn.addEventListener('click', () => {
    toggleOn = !toggleOn;

    if (toggleOn) {
        toggleIcon.src="icons/sun.png";
        document.body.classList.add("light-theme");
        document.body.classList.remove("dark-theme");
    } else {
        toggleIcon.src="icons/moon.png";
        document.body.classList.add("dark-theme");
        document.body.classList.remove("light-theme");
    }

    if (toggleBtn.matches(':hover')) {
        if (toggleOn) {
            toggleIcon.src="icons/sun-hovered.png";
            toggleBtn.setAttribute("title", "Switch to darkmode");
        } else {
            toggleIcon.src="icons/moon-hovered.png";
            toggleBtn.setAttribute("title", "Switch to lightmode");
        }
    }
});

toggleBtn.addEventListener('mouseenter', () => {
    if (toggleOn) {
        toggleIcon.src="icons/sun-hovered.png";
        toggleBtn.setAttribute("title", "Switch to darkmode")
    } else {
        toggleIcon.src="icons/moon-hovered.png";
        toggleBtn.setAttribute("title", "Switch to lightmode")
    }
 });

 toggleBtn.addEventListener('mouseleave', () => {
    if (toggleOn) {
        toggleIcon.src="icons/sun.png";
    } else {
        toggleIcon.src="icons/moon.png";
    }
 });

// ----- SCROLL TRIGGERED ANIMATIONS -----
// LOGO
hoverSoundFx(document.querySelector('.js-logo'));
clickSoundFx(document.querySelector('.js-logo'));

// ABOUT
hoverSoundFx(document.querySelector('.js-about-link'));
clickSoundFx(document.querySelector('.js-about-link'));

//SOCIALS
forEachHoverFx(document.querySelectorAll('.fab'));

// EDUCATION
hoverSoundFx(document.querySelector('.biodata-folder'));
clickSoundFx(document.querySelector('.biodata-folder'));

hoverSoundFx(document.querySelector('.education-folder'));
clickSoundFx(document.querySelector('.education-folder'));

hoverSoundFx(document.querySelector('.location-folder'));
clickSoundFx(document.querySelector('.location-folder'));

// PROJECTS
hoverSoundFx(document.querySelector('.js-projects-link'));
clickSoundFx(document.querySelector('.js-projects-link'));

forEachHoverFx(document.querySelectorAll('.projects-container-boxes'));
forEachClickFx(document.querySelectorAll('.projects-container-boxes'));

// PORTFOLIO
hoverSoundFx(document.querySelector('.js-portfolio-link'));
clickSoundFx(document.querySelector('.js-portfolio-link'));

//CONTACT
hoverSoundFx(document.querySelector('.js-contact-link'));
clickSoundFx(document.querySelector('.js-contact-link'));

hoverSoundFx(document.querySelector('.sound-button'));
clickSoundFx(document.querySelector('.sound-button'));

hoverSoundFx(document.querySelector('.light-dark-toggle'));
clickSoundFx(document.querySelector('.light-dark-toggle'));

//FOREACH
forEachHoverFx(document.querySelectorAll('.hobbies-container-boxes'));
forEachClickFx(document.querySelectorAll('.hobbies-container-boxes'));





