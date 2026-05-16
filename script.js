// =========================================
// BURGER TECH - SCRIPT PRINCIPAL
// =========================================

// --- 1. LÓGICA DEL SLIDESHOW (menu.html) ---
let indiceSlide = 1;

document.addEventListener("DOMContentLoaded", function() {
    if(document.querySelector(".slideshow-container")) {
        mostrarSlides(indiceSlide);
    }
});

function cambiarSlide(n) {
    mostrarSlides(indiceSlide += n);
}

function mostrarSlides(n) {
    let slides = document.getElementsByClassName("slide");
    
    if (n > slides.length) { indiceSlide = 1 }    
    if (n < 1) { indiceSlide = slides.length }
    
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }
    
    slides[indiceSlide-1].style.display = "block";  
}

// --- 2. LÓGICA DE VALIDACIÓN DE FORMULARIO (reservas.html) ---
document.addEventListener("DOMContentLoaded", function() {
    const formulario = document.getElementById("form-reserva");

    if (formulario) {
        formulario.addEventListener("submit", function(evento) {
            evento.preventDefault();

            let nombre = document.getElementById("nombre").value.trim();
            let email = document.getElementById("email").value.trim();
            let fecha = document.getElementById("fecha").value;

            let formularioValido = true;

            document.getElementById("error-nombre").innerText = "";
            document.getElementById("error-email").innerText = "";
            document.getElementById("error-fecha").innerText = "";
            document.getElementById("mensaje-exito").style.display = "none";

            if (nombre === "") {
                document.getElementById("error-nombre").innerText = "El nombre es obligatorio.";
                formularioValido = false;
            }

            if (email === "") {
                document.getElementById("error-email").innerText = "El correo es obligatorio.";
                formularioValido = false;
            } else if (!email.includes("@") || !email.includes(".")) {
                document.getElementById("error-email").innerText = "Ingresa un correo electrónico válido.";
                formularioValido = false;
            }

            if (fecha === "") {
                document.getElementById("error-fecha").innerText = "Debes seleccionar una fecha.";
                formularioValido = false;
            }

            if (formularioValido) {
                document.getElementById("mensaje-exito").style.display = "block";
                formulario.reset();
            }
        });
    }
});

// --- 3. LÓGICA DEL MODO OSCURO (Todas las páginas) ---
document.addEventListener("DOMContentLoaded", function() {
    const btnDarkMode = document.getElementById("btn-dark-mode");
    
    if (localStorage.getItem("modoOscuro") === "activado") {
        document.body.classList.add("dark-mode");
        if (btnDarkMode) btnDarkMode.innerText = "☀️ Modo Claro";
    }

    if (btnDarkMode) {
        btnDarkMode.addEventListener("click", function(e) {
            e.preventDefault(); 
            
            document.body.classList.toggle("dark-mode");
            
            if (document.body.classList.contains("dark-mode")) {
                localStorage.setItem("modoOscuro", "activado");
                btnDarkMode.innerText = "☀️ Modo Claro";
            } else {
                localStorage.setItem("modoOscuro", "desactivado");
                btnDarkMode.innerText = "🌙 Modo Oscuro";
            }
        });
    }
});