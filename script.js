window.addEventListener("load", () => {
    alert("¡Bienvenido a la Fanpage de Clases de World of Warcraft!");
});

// Validación del formulario
document.getElementById("encuesta-form").addEventListener("submit", function(event) {
    const clase = document.getElementById("clase").value.trim();

    // Si no se selecciona ninguna clase (valor vacío o por defecto)
    if (clase === "" || clase === "selecciona") {
        alert("⚠️ Error: Debes seleccionar una clase antes de enviar el formulario.");
        event.preventDefault(); // Evita el envío del formulario
    } else {
        alert(`¡Gracias por participar! Tu clase favorita es: ${clase}.`);
    }
});