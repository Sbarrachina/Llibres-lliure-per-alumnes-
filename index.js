// Afegir llibres a la taula amb persistència a LocalStorage
const formulari = document.getElementById("formulari");
const llista = document.getElementById("llistaLlibres").querySelector("tbody");
const STORAGE_KEY = "inventariLlibres";

// Carregar llibres des de LocalStorage
function carregarLlibres() {
  const dades = localStorage.getItem(STORAGE_KEY);
  if (dades) {
    const llibres = JSON.parse(dades);
    llibres.forEach(llibre => afegirFila(llibre, false));
  }
}

// Guardar llibres a LocalStorage
function guardarLlibres() {
  const llibres = [];
  llista.querySelectorAll("tr").forEach(tr => {
    const cells = tr.querySelectorAll("td");
    llibres.push({
      titol: cells[0].textContent,
      autor: cells[1].textContent,
      alumne: cells[2].textContent,
      estat: cells[3].textContent
    });
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(llibres));
}

// Crear una fila a la taula
function afegirFila({ titol, autor, alumne, estat }, guardar = true) {
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${titol}</td>
    <td>${autor}</td>
    <td>${alumne}</td>
    <td>${estat}</td>
    <td class="actions no-print">
      <button class="danger">Esborrar</button>
    </td>
  `;

  // Acció per esborrar
  tr.querySelector(".danger").addEventListener("click", function () {
    tr.remove();
    guardarLlibres();
  });

  llista.appendChild(tr);
  if (guardar) guardarLlibres();
}

// Quan enviem el formulari
formulari.addEventListener("submit", function (e) {
  e.preventDefault();

  const llibre = {
    titol: document.getElementById("titol").value,
    autor: document.getElementById("autor").value,
    alumne: document.getElementById("alumne").value,
    estat: document.getElementById("estat").value
  };

  afegirFila(llibre);
  formulari.reset();
});

// Funció d'impressió
function imprimir() {
  window.print();
}

// Afegir nova opció "donat" al select si no existeix
const selectEstat = document.getElementById("estat");
if (![...selectEstat.options].some(opt => opt.value === "donat")) {
  const opcio = document.createElement("option");
  opcio.value = "donat";
  opcio.textContent = "Donat";
  selectEstat.appendChild(opcio);
}

// Carregar dades en iniciar
carregarLlibres();