// Programa 4 – Usuarios (JSONPlaceholder)
const URL = "https://jsonplaceholder.typicode.com/users";
let cacheUsuarios = [];
let cargado = false;

// Normaliza texto (minúsculas y sin acentos)
const norm = (s) =>
  (s ?? "")
    .toString()
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

// Pinta filas o estado vacío
const pintarFilas = (lista) => {
  const tbody = document.getElementById("tbody");
  tbody.innerHTML = "";

  if (!lista || lista.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 4;
    td.textContent = cargado ? "Sin datos para mostrar." : "Cargando…";
    td.style.textAlign = "center";
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  lista.forEach((u) => {
    const tr = document.createElement("tr");
    ["id", "name", "username", "email"].forEach((campo) => {
      const td = document.createElement("td");
      td.textContent = u[campo];
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
};

// Carga usuarios (auto-llamada en DOMContentLoaded)
async function cargarUsuarios() {
  const btnBuscar = document.querySelector('#form-buscar button[type="submit"]');
  try {
    cargado = false;
    btnBuscar.disabled = true;
    pintarFilas([]); // estado "Cargando…"

    const res = await fetch(URL, { cache: "no-store" });
    if (!res.ok) throw new Error("Error al obtener usuarios.");
    const data = await res.json();

    cacheUsuarios = Array.isArray(data) ? data.slice(0, 10) : [];
    cargado = true;
    pintarFilas(cacheUsuarios);
  } catch (err) {
    cargado = true; // para que muestre "Sin datos…" si recargas tabla
    cacheUsuarios = [];
    pintarFilas([]);
    alert(err.message || "Ocurrió un error inesperado al cargar usuarios.");
  } finally {
    btnBuscar.disabled = false;
  }
}

// Buscar por username o name (coincidencia parcial)
function buscar(term) {
  const q = norm(term);
  if (!q) return cacheUsuarios;

  return cacheUsuarios.filter((u) => {
    const byUser = norm(u.username).includes(q);
    const byName = norm(u.name).includes(q);
    return byUser || byName;
  });
}

/* ------------------ Eventos ------------------ */
document.addEventListener("DOMContentLoaded", async () => {
  await cargarUsuarios(); // auto-cargar al abrir
  document.getElementById("username").placeholder = "Bret o Leanne Graham";
});

document.getElementById("btn-cargar").addEventListener("click", async () => {
  await cargarUsuarios();
});

document.getElementById("form-buscar").addEventListener("submit", (e) => {
  e.preventDefault();

  if (!cacheUsuarios.length) {
    alert("Primero carga los usuarios.");
    return;
  }

  const qRaw = document.getElementById("username").value;
  const resultados = buscar(qRaw);

  if (resultados.length === 0) {
    alert("No se encontró el usuario en la lista cargada.");
  }
  pintarFilas(resultados);
});

// Si el input queda vacío, volvemos a mostrar todos
document.getElementById("username").addEventListener("input", (e) => {
  if (e.target.value.trim() === "" && cacheUsuarios.length) {
    pintarFilas(cacheUsuarios);
  }
});
