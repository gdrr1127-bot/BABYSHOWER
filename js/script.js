function scrollToMensaje() {
    document.querySelector(".mensaje").scrollIntoView({ behavior: "smooth" });
}
if (navigator.vibrate) {
    navigator.vibrate(50);
}
// 📅 FECHA
const eventDate = new Date(2026, 4, 23, 16, 0, 0).getTime();

// ⏳ CONTADOR
setInterval(() => {
    const now = new Date().getTime();
    const diff = eventDate - now;

    if (diff <= 0) {
        document.querySelector(".countdown-container").innerHTML = "¡Hoy es el evento! 🎉";
        return;
    }

    document.getElementById("days").innerText =
        Math.floor(diff / (1000 * 60 * 60 * 24));

    document.getElementById("hours").innerText =
        Math.floor((diff / (1000 * 60 * 60)) % 24);

    document.getElementById("minutes").innerText =
        Math.floor((diff / (1000 * 60)) % 60);

    document.getElementById("seconds").innerText =
        Math.floor((diff / 1000) % 60);

}, 1000);

// 💌 INTRO + MÚSICA
document.addEventListener("DOMContentLoaded", () => {

    const intro = document.getElementById("intro");
    const sobre = document.querySelector(".sobre");
    const musica = document.getElementById("musica");

    sobre.addEventListener("click", () => {

        // 🎵 música con fade
        musica.volume = 0;
        musica.play().catch(() => {});

        let vol = 0;
        const fade = setInterval(() => {
            if (vol < 0.25) {
                vol += 0.02;
                musica.volume = vol;
            } else {
                clearInterval(fade);
            }
        }, 200);

        // ✉️ animación
        sobre.classList.add("abrir");

        setTimeout(() => {
            intro.classList.add("fade-out");

            setTimeout(() => {
                intro.style.display = "none";
            }, 1000);

        }, 800);
    });

});

// 🌸 pétalos
setInterval(() => {
    const petalo = document.createElement("div");
    petalo.classList.add("petalo");

    petalo.style.opacity = Math.random();
petalo.style.transform = `scale(${Math.random()})`;

    document.body.appendChild(petalo);

    setTimeout(() => petalo.remove(), 6000);

}, 300);

// 🎬 animaciones
const mensaje = document.querySelector(".mensaje");
const cards = document.querySelectorAll(".evento");

window.addEventListener("scroll", () => {

    if (mensaje) {
        const pos = mensaje.getBoundingClientRect().top;
        if (pos < window.innerHeight - 100) {
            mensaje.style.opacity = "1";
            mensaje.style.transform = "translateY(0)";
        }
    }

    cards.forEach(card => {
        const pos = card.getBoundingClientRect().top;
        if (pos < window.innerHeight - 80) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });

});

// 📍 maps
function abrirMaps() {
    window.open("https://www.google.com/maps/search/?api=1&query=22.781832,-102.481133", "_blank");
}
