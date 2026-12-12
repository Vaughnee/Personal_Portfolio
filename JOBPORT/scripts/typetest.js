const typetest = document.getElementById("typetest");

document.body.addEventListener('keydown', (event) => {
    if (event.altkey && event.key.toLowerCase() === 'k' ) {
        typetest.style.display = "flex";

        document.querySelectorAll('section').forEach(section => {
            section.classList.add('blurred');
        });

    } else if (event.key === 'Escape') {
        typetest.style.display = "none";
    }
})