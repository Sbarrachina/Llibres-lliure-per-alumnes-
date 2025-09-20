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
      portada: cells[0].querySelector("img")?.src || "",
      titol: cells[1].textContent,
      autor: cells[2].textContent,
      alumne: cells[3].textContent,
      estat: cells[4].textContent
    });
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(llibres));
}

// Crear una fila a la taula
function afegirFila({ portada, titol, autor, alumne, estat }, guardar = true) {
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${portada ? `<img src="${portada}" alt="Portada" width="50">` : ""}</td>
    <td>${titol}</td>
    <td>${autor}</td>
    <td>${alumne}</td>
    <td>${estat}</td>
    <td class="actions no-print">
      <button class="edit">Editar</button>
      <button class="danger">Esborrar</button>
    </td>
  `;

  // Acció per esborrar
  tr.querySelector(".danger").addEventListener("click", function () {
    tr.remove();
    guardarLlibres();
  });

  // Acció per editar
  tr.querySelector(".edit").addEventListener("click", function () {
    editarFila(tr);
  });

  llista.appendChild(tr);
  if (guardar) guardarLlibres();
}

// Funció per editar una fila
function editarFila(tr) {
  const cells = tr.querySelectorAll("td");
  
  // Guardar valors originals
  const imatge = cells[0].querySelector("img");
  const dadesOriginals = [
    imatge ? imatge.src : "",
    cells[1].textContent,
    cells[2].textContent,
    cells[3].textContent,
    cells[4].textContent
  ];

  // Substituir text per inputs
  cells[0].innerHTML = `<input type="url" value="${dadesOriginals[0]}">`;
  cells[1].innerHTML = `<input type="text" value="${dadesOriginals[1]}">`;
  cells[2].innerHTML = `<input type="text" value="${dadesOriginals[2]}">`;
  cells[3].innerHTML = `<input type="text" value="${dadesOriginals[3]}">`;
  cells[4].innerHTML = `
    <select>
      <option value="disponible" ${dadesOriginals[4]==="disponible"?"selected":""}>Disponible</option>
      <option value="prestat" ${dadesOriginals[4]==="prestat"?"selected":""}>Prestat</option>
      <option value="donat" ${dadesOriginals[4]==="donat"?"selected":""}>Donat</option>
    </select>
  `;

  // Canviar botons
  const accions = cells[5];
  accions.innerHTML = `
    <button class="save">Guardar</button>
    <button class="cancel">Cancel·lar</button>
  `;

  // Guardar canvis
  accions.querySelector(".save").addEventListener("click", function () {
    const nousValors = [
      cells[0].querySelector("input").value,
      cells[1].querySelector("input").value,
      cells[2].querySelector("input").value,
      cells[3].querySelector("input").value,
      cells[4].querySelector("select").value
    ];

    // Actualitzar cel·les
    cells[0].innerHTML = nousValors[0] ? `<img src="${nousValors[0]}" width="50">` : "";
    cells[1].textContent = nousValors[1];
    cells[2].textContent = nousValors[2];
    cells[3].textContent = nousValors[3];
    cells[4].textContent = nousValors[4];

    // Tornar a posar botons inicials
    accions.innerHTML = `
      <button class="edit">Editar</button>
      <button class="danger">Esborrar</button>
    `;

    accions.querySelector(".edit").addEventListener("click", () => editarFila(tr));
    accions.querySelector(".danger").addEventListener("click", () => { tr.remove(); guardarLlibres(); });

    guardarLlibres();
  });

  // Cancel·lar canvis
  accions.querySelector(".cancel").addEventListener("click", function () {
    cells[0].innerHTML = dadesOriginals[0] ? `<img src="${dadesOriginals[0]}" width="50">` : "";
    cells[1].textContent = dadesOriginals[1];
    cells[2].textContent = dadesOriginals[2];
    cells[3].textContent = dadesOriginals[3];
    cells[4].textContent = dadesOriginals[4];

    accions.innerHTML = `
      <button class="edit">Editar</button>
      <button class="danger">Esborrar</button>
    `;

    accions.querySelector(".edit").addEventListener("click", () => editarFila(tr));
    accions.querySelector(".danger").addEventListener("click", () => { tr.remove(); guardarLlibres(); });
  });
}

// Quan enviem el formulari
formulari.addEventListener("submit", function (e) {
  e.preventDefault();

  const llibre = {
    portada: document.getElementById("portada").value,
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
