
/* =================================
   NAVIDAD BEAUTY STUDY ANGEL'S
================================= */

// CONTENEDOR DE DECORACIÓN
const christmasDecor = document.createElement("div");
christmasDecor.classList.add("christmas-decor");
document.body.appendChild(christmasDecor);

<<<<<<< HEAD
// Esferas doradas

["ball-one", "ball-two", "ball-three", "ball-four", "ball-five", "ball-six"].forEach(position => {
=======
// ESFERAS DORADAS
[
    "ball-one",
    "ball-two",
    "ball-three",
    "ball-four",
    "ball-five"
].forEach(position => {
>>>>>>> c0476c0952bff5044d268956eb9ed85cd39655a6

    const ball = document.createElement("span");
    ball.classList.add("christmas-ball", position);
    christmasDecor.appendChild(ball);

});

// DESTELLOS DECORATIVOS
const starPositions = [
<<<<<<< HEAD
    { left: "5%", top: "120px" },
    { left: "17%", top: "70px" },
    { left: "30%", top: "150px" },
    { left: "44%", top: "95px" },
    { left: "58%", top: "175px" },
    { left: "72%", top: "65px" },
    { left: "85%", top: "115px" },
    { left: "95%", top: "210px" },
    { left: "3%", top: "42%" },
    { left: "97%", top: "56%" },
    { left: "6%", top: "74%" },
    { left: "93%", top: "85%" }
=======
    { left: "8%", top: "120px" },
    { left: "88%", top: "95px" },
    { left: "96%", top: "180px" },
    { left: "4%", top: "260px" },
    { left: "75%", top: "70px" },
    { left: "15%", top: "48%" },
    { left: "92%", top: "55%" },
    { left: "6%", top: "78%" },
    { left: "85%", top: "85%" },
    { left: "50%", top: "92%" }
>>>>>>> c0476c0952bff5044d268956eb9ed85cd39655a6
];

starPositions.forEach(position => {

    const star = document.createElement("span");

    star.classList.add("christmas-star");
    star.textContent = "✧";

    star.style.left = position.left;
    star.style.top = position.top;
    star.style.fontSize = (Math.random() * 6 + 10) + "px";
    star.style.animationDelay = (Math.random() * 2.5).toFixed(1) + "s";

    christmasDecor.appendChild(star);

});

// COPOS Y DESTELLOS DORADOS
const snowSymbols = ["❄", "❅", "✧", "✦"];

function createSnowflake() {

    const snowflake = document.createElement("span");

    snowflake.classList.add("snowflake");

    snowflake.textContent =
        snowSymbols[Math.floor(Math.random() * snowSymbols.length)];

    snowflake.style.left = Math.random() * 100 + "vw";

    snowflake.style.fontSize =
        (Math.random() * 10 + 9) + "px";

    snowflake.style.color =
        Math.random() < 0.75 ? "#C6A46A" : "#FFFFFF";

    const duration = Math.random() * 5 + 8;

    snowflake.style.animationDuration = duration + "s";

    snowflake.style.opacity = String(Math.random() * 0.4 + 0.3);

    document.body.appendChild(snowflake);

    setTimeout(() => {
        snowflake.remove();
    }, duration * 1000);

}

<<<<<<< HEAD
// Generar nieve sin saturar la pantalla

setInterval(createSnowflake, 650);
=======
// GENERAR NIEVE
setInterval(createSnowflake, 800);
>>>>>>> c0476c0952bff5044d268956eb9ed85cd39655a6


