const niveles = [
{
    nombre: "Fácil",
    elementos: [
    { nombre: "Ruido excesivo", riesgo: true, retro: "Puede causar pérdida auditiva." },
    { nombre: "Planta decorativa", riesgo: false, retro: "No es un riesgo." },
    { nombre: "Temperatura extrema", riesgo: true, retro: "Puede causar estrés térmico." },
    { nombre: "Silla ergonómica", riesgo: false, retro: "Mejora la postura, no es un riesgo." },
    { nombre: "Iluminación deficiente", riesgo: true, retro: "Afecta la visibilidad y genera fatiga." },
    { nombre: "Buena iluminación", riesgo: false, retro: "Ayuda a trabajar mejor." }
    ]
},
{
    nombre: "Medio",
    elementos: [
    { nombre: "Vibraciones constantes", riesgo: true, retro: "Causan fatiga muscular y lesiones." },
    { nombre: "Mesa limpia", riesgo: false, retro: "Un espacio limpio no es riesgo." },
    { nombre: "Radiación no controlada", riesgo: true, retro: "Puede dañar células y tejidos." },
    { nombre: "Cables sueltos", riesgo: true, retro: "Riesgo de tropiezos y caídas." },
    { nombre: "Ventilación adecuada", riesgo: false, retro: "Mejora el confort térmico." },
    { nombre: "Orden y limpieza", riesgo: false, retro: "Reduce riesgos." },
    { nombre: "Humedad elevada", riesgo: true, retro: "Afecta salud y puede generar moho." },
    { nombre: "Ruido moderado", riesgo: true, retro: "A largo plazo puede ser dañino." }
    ]
},
{
    nombre: "Difícil",
    elementos: [
    { nombre: "Radiación ionizante", riesgo: true, retro: "Altamente peligrosa si no se controla." },
    { nombre: "Luces parpadeantes", riesgo: true, retro: "Causan fatiga visual y estrés." },
    { nombre: "Silla con ruedas bloqueadas", riesgo: false, retro: "Evita deslizamientos accidentales." },
    { nombre: "Ruido intermitente", riesgo: true, retro: "Aumenta el estrés y afecta concentración." },
    { nombre: "Corrientes de aire frío", riesgo: true, retro: "Pueden causar contracturas musculares." },
    { nombre: "Superficie antideslizante", riesgo: false, retro: "Previene caídas." },
    { nombre: "Iluminación LED regulada", riesgo: false, retro: "Es adecuada y no genera riesgo." },
    { nombre: "Equipos mal mantenidos", riesgo: true, retro: "Pueden fallar y causar accidentes." },
    { nombre: "Zona de descanso ergonómica", riesgo: false, retro: "Favorece la recuperación física." }
    ]
}
];

let score = 0;
let nivelActual = 0;

function cargarNivel() {
const grid = document.getElementById("game-grid");
grid.innerHTML = "";

const nivel = niveles[nivelActual];
document.getElementById("nivel").textContent = `Nivel: ${nivelActual + 1} (${nivel.nombre}) - Mínimo: ${nivel.puntosMinimos} pts`;

const elementosMezclados = nivel.elementos.sort(() => 0.5 - Math.random());

elementosMezclados.forEach((item) => {
    const card = document.createElement("div");
    card.className = "card";
    card.textContent = item.nombre;

    card.addEventListener("click", () => {
    if (card.classList.contains("correct") || card.classList.contains("wrong")) return;

    const feedback = document.createElement("div");
    feedback.className = "feedback";

    if (item.riesgo) {
        card.classList.add("correct");
        score += 10;
        feedback.textContent = "✅ " + item.nombre + ": " + item.retro;
    } else {
        card.classList.add("wrong");
        score -= 5;
        feedback.textContent = "❌ " + item.nombre + ": " + item.retro;
    }

    card.appendChild(feedback);
    actualizarPuntos();

    verificarEstadoJuego();
    });

    grid.appendChild(card);
});

actualizarPuntos();
}

function verificarEstadoJuego() {
const nivel = niveles[nivelActual];
const tarjetas = document.querySelectorAll(".card");

  // Verificar si seleccionó 2 o más incorrectos para perder
const incorrectosSeleccionados = Array.from(tarjetas).filter(card => card.classList.contains("wrong")).length;
if (incorrectosSeleccionados >= 2) {
    setTimeout(() => {
    alert("❌ Has seleccionado 2 o más elementos incorrectos. Perdiste. Intenta de nuevo.");
    reiniciarJuego();
    }, 300);
    return;
}

  // Verificar que todos los items con riesgo estén marcados como correctos para avanzar
const todosCorrectosSeleccionados = nivel.elementos
    .filter(e => e.riesgo)
    .every(e => {
    return Array.from(tarjetas).some(card => card.textContent.includes(e.nombre) && card.classList.contains("correct"));
    });

if (todosCorrectosSeleccionados) {
    setTimeout(() => {
    alert(`✅ Has superado el nivel ${nivelActual + 1}. Avanzas al siguiente.`);
    pasarAlSiguienteNivel();
    }, 700);
}
}

function pasarAlSiguienteNivel() {
if (nivelActual < niveles.length - 1) {
    nivelActual++;
    cargarNivel();
} else {
    alert(`🎉 ¡Felicidades! Has completado todos los niveles.\nPuntuación final: ${score}`);
}
}

function actualizarPuntos() {
document.getElementById("score").textContent = "Puntos: " + score;
}

function reiniciarJuego() {
score = 0;
nivelActual = 0;
actualizarPuntos();
cargarNivel();
}

cargarNivel();

