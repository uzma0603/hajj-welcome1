// ============================
// LOADER
// ============================

window.addEventListener("load", () => {

    setTimeout(() => {
        document.getElementById("loader").style.display = "none";
    }, 2500);

});

// ============================
// ENVELOPE OPEN
// ============================

const envelope = document.getElementById("envelope");
const website = document.getElementById("website");
const envelopeSection = document.getElementById("envelopeSection");

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let playing = false;

envelope.addEventListener("click", () => {

    envelope.classList.add("open");

    // Start music automatically
    music.volume = 0.5;

    music.play().then(() => {

        playing = true;
        musicBtn.innerHTML = "🔊";

    }).catch((err) => {

        console.log("Autoplay blocked:", err);

    });

    setTimeout(() => {

        envelopeSection.style.display = "none";
        website.style.display = "block";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 1000);

});

// ============================
// MUSIC BUTTON
// ============================

musicBtn.addEventListener("click", () => {

    if (playing) {

        music.pause();
        musicBtn.innerHTML = "🎵";
        playing = false;

    } else {

        music.play();
        musicBtn.innerHTML = "🔊";
        playing = true;

    }

});

// ============================
// FALLING PETALS
// ============================

const petals = document.getElementById("petals");

function createPetal() {

    const petal = document.createElement("div");

    petal.className = "petal";

  petal.innerHTML = "✨";

    petal.style.left = Math.random() * 100 + "vw";

    petal.style.fontSize = (20 + Math.random() * 15) + "px";

    petal.style.animationDuration = (5 + Math.random() * 5) + "s";

    petals.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 10000);

}

setInterval(createPetal, 400);