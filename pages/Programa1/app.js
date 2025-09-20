// Arrow function que decide el resultado
const decidirGanador = (usuario, pc) => {
  if (usuario === pc) return "Empate";
  const ganaUsuario =
    (usuario === "piedra" && pc === "tijera") ||
    (usuario === "papel" && pc === "piedra") ||
    (usuario === "tijera" && pc === "papel");
  return ganaUsuario ? "¡Ganaste!" : "Perdiste";
};

document.getElementById("form-juego").addEventListener("submit", (e) => {
  e.preventDefault();
  const opciones = ["piedra", "papel", "tijera"];
  const usuario = document.getElementById("eleccion").value;
  const pc = opciones[Math.floor(Math.random() * opciones.length)];
  const msg = decidirGanador(usuario, pc);

  document.getElementById("resultado").innerText =
    `Tú: ${usuario} | PC: ${pc} → ${msg}`;
});
