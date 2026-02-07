// Pantalla inicial
function aceptar() {
    document.getElementById("inicio").style.display = "none";
}

const noBtn = document.getElementById("no");
noBtn.addEventListener("mouseover", () => {
    noBtn.style.left = Math.random() * 200 - 100 + "px";
    noBtn.style.top = Math.random() * 200 - 100 + "px";
});

// Scroll
function scrollGaleria() {
    document.getElementById("galeria").scrollIntoView({ behavior: "smooth" });
}

// Corazones
const hearts = document.querySelector(".hearts");
setInterval(() => {
    const heart = document.createElement("span");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (Math.random() * 3 + 3) + "s";
    hearts.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
}, 400);

// Modal
function verImagen(img) {
    document.getElementById("modal").style.display = "flex";
    document.getElementById("modalImg").src = img.src;
    document.getElementById("textoFoto").innerText =
        "Este momento vive para siempre en mi corazón ❤️";
}

function cerrarModal() {
    document.getElementById("modal").style.display = "none";
}

// Contador
const inicio = new Date("2025-09-18");
setInterval(() => {
    const ahora = new Date();
    const diff = ahora - inicio;
    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
    document.getElementById("tiempo").innerText =
        `Llevamos ${dias} días escribiendo nuestra historia ❤️
        y cada día te amo más 💕`;
}, 1000);

// Frase random
const frases = [
    "Eres mi lugar favorito ❤️",
    "Siempre voy a elegirte 💕",
    "Contigo todo es mejor ✨",
    "Mi mejor historia eres tú 💖"
];
document.getElementById("fraseRandom").innerText =
    frases[Math.floor(Math.random() * frases.length)];

// Mensaje secreto
function mostrarSecreto() {
    document.getElementById("mensajeSecreto").style.display = "block";
}

// Música
function cambiarCancion(src) {
    const audio = document.getElementById("audio");
    audio.src = src;
    audio.play();
}

// Final
function finalSorpresa() {
    document.getElementById("finalMsg").innerText =
        "Te amo más de lo que las palabras pueden decir ❤️";
}
