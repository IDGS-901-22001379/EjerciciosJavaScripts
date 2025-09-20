// Calcula años/meses/días exactos entre dos fechas
function diffYMD(fromDate, toDate) {
  // Clonar para no mutar
  let y = toDate.getFullYear() - fromDate.getFullYear();
  let m = toDate.getMonth() - fromDate.getMonth();
  let d = toDate.getDate() - fromDate.getDate();

  if (d < 0) {
    // Pedimos prestado al mes anterior
    const temp = new Date(toDate.getFullYear(), toDate.getMonth(), 0);
    d += temp.getDate();
    m -= 1;
  }
  if (m < 0) {
    m += 12;
    y -= 1;
  }
  return { y, m, d };
}

document.getElementById("form-fecha").addEventListener("submit", (e) => {
  e.preventDefault();
  const val = document.getElementById("nacimiento").value;
  if (!val) return;
  const nacimiento = new Date(val);
  const hoy = new Date();

  if (nacimiento > hoy) {
    document.getElementById("salida").innerText = "La fecha no puede ser futura.";
    return;
  }
  const { y, m, d } = diffYMD(nacimiento, hoy);
  document.getElementById("salida").innerText =
    `Han pasado ${y} años, ${m} meses y ${d} días.`;
});
