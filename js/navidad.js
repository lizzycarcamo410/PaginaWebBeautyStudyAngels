
/* =================================
   NAVIDAD BEAUTY STUDY ANGEL'S
   DECORACIÓN SUTIL
================================= */

// Contenedor de decoración
const christmasDecor = document.createElement("div");
christmasDecor.classList.add("christmas-decor");
document.body.appendChild(christmasDecor);

// Tres esferas doradas
["ball-one", "ball-two", "ball-three"].forEach(position => {
    const ball = document.createElement("span");

    ball.classList.add("christmas-ball", position);

    christmasDecor.appendChild(ball);
});

// Copos de nieve dorados y blancos
const snowSymbols = ["❄", "❅"];

function createSnowflake() {
    const snowflake = document.createElement("span");

    snowflake.classList.add("snowflake");

    snowflake.textContent =
        snowSymbols[Math.floor(Math.random() * snowSymbols.length)];

    snowflake.style.left = Math.random() * 100 + "vw";

    snowflake.style.fontSize =
        (Math.random() * 8 + 9) + "px";

    snowflake.style.color =
        Math.random() < 0.75 ? "#C6A46A" : "#FFFFFF";

    const duration = Math.random() * 5 + 9;

    snowflake.style.animationDuration = duration + "s";

    snowflake.style.opacity =
        String(Math.random() * 0.3 + 0.3);

    document.body.appendChild(snowflake);

    setTimeout(() => {
        snowflake.remove();
    }, duration * 1000);
}

// Generar copos con menor frecuencia
setInterval(createSnowflake, 900);
