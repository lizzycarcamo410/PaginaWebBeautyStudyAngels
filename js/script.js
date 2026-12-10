
// MENÚ RESPONSIVE

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navbar.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    // Cerrar el menú al seleccionar una pantalla

    navbar.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navbar.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}

// AÑO AUTOMÁTICO

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
