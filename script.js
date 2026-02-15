const garden = document.getElementById("garden");
const messageBox = document.getElementById("messageBox");

/* =========================
   CARGAR TULIPANES AL INICIO
========================= */

window.onload = function () {

    const savedTulips = JSON.parse(localStorage.getItem("tulips"));

    if (savedTulips && savedTulips.length > 0) {

        savedTulips.forEach(data => {
            createTulip(data.message);
        });

    } else {

        const initialTulips = [
            "Gracias por estar en mi vida 🌷",
            "Tus mensajes cambian mis días ✨",
            "Nunca dejes de soñar 💫",
            "Perdón si te he fallado",
            "Vas a ser una gran enfermera",
            "Confía en ti",
            "Vamos a loquear",
            "Cuando me necesites voy a estar",
            "Gracias por confiar en mí",
            "Eres especial",
            "Nunca dudes de mi amistad",
            "Todo tiene solución",
            "Lo estás haciendo bien",
            "ACTIVA LA RACHAAAAAA!!!",
            "Estoy orgulloso de ti",
            "Eres mi mejor amiga",
            "Eres una en un millón",
            "Si Daddy Yankee te conociera le caerías muy bien",
            "TATIANA (EL CACHO)",
            "Espero que te guste esto jejeje"
        ];

        initialTulips.forEach(message => {
            createTulip(message);
        });

        localStorage.setItem(
            "tulips",
            JSON.stringify(initialTulips.map(msg => ({ message: msg })))
        );
    }
};


/* =========================
   CREAR TULIPÁN
========================= */

function createTulip(message) {

    const tulipContainer = document.createElement("div");
    tulipContainer.classList.add("tulip-container");

    const tulip = document.createElement("div");
    tulip.classList.add("tulip");
    tulip.textContent = "🌷";

    tulip.addEventListener("click", () => {
        messageBox.textContent = message;

        // SOLO activar popup en celular
        if (window.innerWidth <= 600) {
            messageBox.classList.add("active");
        }
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", () => {
        tulipContainer.remove();
        removeTulip(message);
        messageBox.textContent = "Tulipán eliminado 🌷";
    });

    tulipContainer.appendChild(tulip);
    tulipContainer.appendChild(deleteBtn);

    garden.appendChild(tulipContainer);
}


/* =========================
   AGREGAR NUEVO
========================= */

function addTulip() {

    const input = document.getElementById("newMessage");

    if (input.value.trim() === "") return;

    createTulip(input.value);
    saveTulip(input.value);

    input.value = "";
}


/* =========================
   GUARDAR
========================= */

function saveTulip(message) {

    const tulips = JSON.parse(localStorage.getItem("tulips")) || [];

    tulips.push({ message: message });

    localStorage.setItem("tulips", JSON.stringify(tulips));
}


/* =========================
   ELIMINAR
========================= */

function removeTulip(message) {

    let tulips = JSON.parse(localStorage.getItem("tulips")) || [];

    tulips = tulips.filter(t => t.message !== message);

    localStorage.setItem("tulips", JSON.stringify(tulips));
}


/* =========================
   CERRAR POPUP EN CELULAR
========================= */

messageBox.addEventListener("click", () => {
    messageBox.classList.remove("active");
});
