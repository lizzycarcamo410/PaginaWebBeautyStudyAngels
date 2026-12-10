
/* =================================
   NAVIDAD BEAUTY STUDY ANGEL'S
================================= */

// Crear decoración navideña

const christmasDecor = document.createElement("div");

christmasDecor.classList.add("christmas-decor");

document.body.appendChild(christmasDecor);

// Esferas doradas

["ball-one", "ball-two", "ball-three"].forEach(position => {

    const ball = document.createElement("span");

    ball.classList.add("christmas-ball", position);

    christmasDecor.appendChild(ball);

});

// Destellos decorativos fijos

const starPositions = [
    { left: "8%", top: "120px" },
    { left: "88%", top: "95px" },
    { left: "96%", top: "180px" },
    { left: "4%", top: "260px" },
    { left: "75%", top: "70px" }
];

starPositions.forEach(position => {

    const star = document.createElement("span");

    star.classList.add("christmas-star");

    star.textContent = "✧";

    star.style.left = position.left;
    star.style.top = position.top;

    christmasDecor.appendChild(star);

});

// Copos de nieve dorados

const snowSymbols = ["❄", "❅", "✧", "✦"];

function createSnowflake() {

    const snowflake = document.createElement("span");

    snowflake.classList.add("snowflake");

    snowflake.textContent =
        snowSymbols[Math.floor(Math.random() * snowSymbols.length)];

    snowflake.style.left = Math.random() * 100 + "vw";

    snowflake.style.fontSize =
        (Math.random() * 10 + 9) + "px";

    snowflake.style.color = "#C6A46A";

    const duration = Math.random() * 5 + 8;

    snowflake.style.animationDuration = duration + "s";

    snowflake.style.opacity = Math.random() * 0.5 + 0.3;

    document.body.appendChild(snowflake);

    setTimeout(() => {
        snowflake.remove();
    }, duration * 1000);

}

// Generar nieve sin saturar la pantalla

setInterval(createSnowflake, 800);


