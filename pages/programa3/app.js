// Solo funciones de arreglos
const aleatorio = () => Math.floor(Math.random() * 101);

document.getElementById("form-gen").addEventListener("submit", (e) => {
  e.preventDefault();

  const numeros = Array.from({ length: 20 }, aleatorio);

  // Mostrar lista
  document.getElementById("lista").textContent = numeros.join(", ");

  // Mayor (reduce)
  const mayor = numeros.reduce((acc, n) => (n > acc ? n : acc), -Infinity);
  // Menor (reduce)
  const menor = numeros.reduce((acc, n) => (n < acc ? n : acc), Infinity);

  document.getElementById("mayor").textContent = mayor;
  document.getElementById("menor").textContent = menor;
});
