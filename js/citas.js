
/* =================================
   CALENDARIO Y SOLICITUD DE CITAS
   BEAUTY STUDY ANGEL'S
================================= */

const appointmentForm = document.getElementById("appointmentForm");
const whatsappNumber = "50487300358";

const dateInput = document.getElementById("appointmentDate");
const dateTrigger = document.getElementById("datePickerTrigger");
const dateDisplay = document.getElementById("dateDisplay");
const calendar = document.getElementById("dateCalendar");
const monthYear = document.getElementById("monthYear");
const calendarDays = document.getElementById("calendarDays");

const prevMonth = document.getElementById("prevMonth");
const nextMonth = document.getElementById("nextMonth");
const clearDate = document.getElementById("clearDate");
const todayDate = document.getElementById("todayDate");

const today = new Date();
today.setHours(0, 0, 0, 0);

let currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
let selectedDate = null;

const monthFormatter = new Intl.DateTimeFormat("es-HN", {
    month: "long",
    year: "numeric"
});

const dateFormatter = new Intl.DateTimeFormat("es-HN", {
    day: "numeric",
    month: "long",
    year: "numeric"
});

function sameDay(date1, date2) {
    return date1 &&
        date2 &&
        date1.getFullYear() === date2.getFullYear() &&
        date1.getMonth() === date2.getMonth() &&
        date1.getDate() === date2.getDate();
}

function formatInputDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function renderCalendar() {
    if (!calendarDays) return;

    monthYear.textContent = monthFormatter.format(currentMonth);

    calendarDays.innerHTML = "";

    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    // Ajustar para que la semana comience el lunes
    const startingDay = (firstDay.getDay() + 6) % 7;

    for (let i = 0; i < startingDay; i++) {
        const empty = document.createElement("span");
        empty.className = "calendar-day empty";
        calendarDays.appendChild(empty);
    }

    for (let day = 1; day <= lastDay.getDate(); day++) {
        const date = new Date(year, month, day);
        const button = document.createElement("button");

        button.type = "button";
        button.textContent = day;
        button.className = "calendar-day";

        if (date < today) {
            button.disabled = true;
        }

        if (sameDay(date, today)) {
            button.classList.add("today");
        }

        if (sameDay(date, selectedDate)) {
            button.classList.add("selected");
        }

        button.addEventListener("click", () => {
            selectedDate = date;
            dateInput.value = formatInputDate(date);
            dateDisplay.textContent = dateFormatter.format(date);

            calendar.hidden = true;
            dateTrigger.classList.remove("active");

            renderCalendar();
        });

        calendarDays.appendChild(button);
    }
}

// Abrir y cerrar calendario
if (dateTrigger && calendar) {
    dateTrigger.addEventListener("click", () => {
        calendar.hidden = !calendar.hidden;
        dateTrigger.classList.toggle("active", !calendar.hidden);
        renderCalendar();
    });
}

// Mes anterior
if (prevMonth) {
    prevMonth.addEventListener("click", () => {
        currentMonth.setMonth(currentMonth.getMonth() - 1);

        const firstAllowedMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            1
        );

        if (currentMonth < firstAllowedMonth) {
            currentMonth = firstAllowedMonth;
        }

        renderCalendar();
    });
}

// Mes siguiente
if (nextMonth) {
    nextMonth.addEventListener("click", () => {
        currentMonth.setMonth(currentMonth.getMonth() + 1);
        renderCalendar();
    });
}

// Seleccionar hoy
if (todayDate) {
    todayDate.addEventListener("click", () => {
        selectedDate = new Date(today);
        dateInput.value = formatInputDate(today);
        dateDisplay.textContent = dateFormatter.format(today);

        currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);

        calendar.hidden = true;
        dateTrigger.classList.remove("active");

        renderCalendar();
    });
}

// Borrar fecha
if (clearDate) {
    clearDate.addEventListener("click", () => {
        selectedDate = null;
        dateInput.value = "";
        dateDisplay.textContent = "Selecciona una fecha";

        calendar.hidden = true;
        dateTrigger.classList.remove("active");

        renderCalendar();
    });
}

// Cerrar al hacer clic fuera
document.addEventListener("click", (event) => {
    if (
        calendar &&
        dateTrigger &&
        !calendar.contains(event.target) &&
        !dateTrigger.contains(event.target)
    ) {
        calendar.hidden = true;
        dateTrigger.classList.remove("active");
    }
});

// Dibujar calendario al cargar
renderCalendar();


// =================================
// ENVÍO DE SOLICITUD POR WHATSAPP
// =================================

if (appointmentForm) {
    appointmentForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("clientName").value.trim();
        const service = document.getElementById("service").value.trim();
        const date = dateInput.value;
        const time = document.getElementById("appointmentTime").value;
        const message = document.getElementById("message").value.trim();

        if (!name || !service || !date || !time) {
            alert("Por favor, completa todos los campos obligatorios. 💗");
            return;
        }

        const selected = new Date(date + "T00:00:00");

        if (selected < today) {
            alert("Por favor, selecciona una fecha válida. 💗");
            return;
        }

        const formattedDate = dateFormatter.format(selected);



const whatsappMessage =
`BEAUTY STUDY ANGEL'S
◆ ───────────────── ◆

¡Hola! Me gustaría solicitar una cita.

◆ MIS DATOS
────────────────────

Nombre: ${name}
Servicio: ${service}
Fecha preferida: ${formattedDate}
Hora preferida: ${time}

◆ MENSAJE ADICIONAL
────────────────────

${message || "Sin comentarios adicionales."}

────────────────────
Mi cita está pendiente de confirmación y quedo atenta a su respuesta.

¡Muchas gracias por su atención!
◆ BEAUTY STUDY ANGEL'S ◆`;



        const whatsappURL =
            "https://wa.me/" + whatsappNumber +
            "?text=" + encodeURIComponent(whatsappMessage);

        window.open(whatsappURL, "_blank");
    });
}
