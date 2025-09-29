const cartaForm = document.getElementById("cartaForm");
const tablaCartas = document.getElementById("tablaCartas");
let cartas = [];

// --- Saludo con usuario ---
const usuario = localStorage.getItem("usuario");
if (usuario) {
  document.getElementById("saludo").textContent = `Hola, ${usuario}! Has ingresado correctamente.`;
} else {
  document.getElementById("saludo").textContent = "No tienes acceso. Por favor inicia sesión.";
}

// --- Cargar datos iniciales desde JSON o localStorage ---
async function cargarDatos() {
  const guardadas = localStorage.getItem("cartas");
  if (guardadas) {
    cartas = JSON.parse(guardadas);
  } else {
    const resp = await fetch("https://carlosreneas.github.io/endpoints/cartas.json");
    const data = await resp.json();
    cartas = data.data.map(c => ({
      numero: c.numero,
      carta: c.carta,
      cantidad: parseInt(c.valor)
    }));
    localStorage.setItem("cartas", JSON.stringify(cartas));
  }
  renderTabla();
}

// --- Renderizar tabla ---
function renderTabla() {
  tablaCartas.innerHTML = "";
  const ordenadas = [...cartas].sort((a, b) => b.cantidad - a.cantidad);
  ordenadas.forEach((c, index) => {
    const fila = `
      <tr>
        <td>${index + 1}</td>
        <td>${c.numero}</td>
        <td>${c.carta}</td>
        <td>${c.cantidad}</td>
      </tr>
    `;
    tablaCartas.innerHTML += fila;
  });
}

// --- Incrementar carta al hacer clic ---
document.addEventListener("click", (e) => {
  if (e.target.closest(".carta-btn")) {
    const num = e.target.closest(".carta-btn").dataset.numero;
    const carta = cartas.find(c => c.numero === num);
    if (carta) {
      carta.cantidad++;
      localStorage.setItem("cartas", JSON.stringify(cartas));
      renderTabla();
    }
  }
});

// --- Guardar nueva carta desde formulario ---
cartaForm.addEventListener("submit", function(event) {
  event.preventDefault();
  const numero = document.getElementById("numero").value;
  const carta = document.getElementById("carta").value.trim();

  if (numero && carta) {
    cartas.push({ numero, carta, cantidad: 0 });
    localStorage.setItem("cartas", JSON.stringify(cartas));
    renderTabla();
    cartaForm.reset();
  }
});

// Inicializar
cargarDatos();
