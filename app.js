function calcularPromedioPonderado(n1, p1, n2, p2, n3, p3, n4, p4) {
  return (n1 * p1 + n2 * p2 + n3 * p3 + n4 * p4) / 100;
}

const btn = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");

btn.addEventListener("click", function () {
  const n1 = parseFloat(document.getElementById("nota1").value);
  const n2 = parseFloat(document.getElementById("nota2").value);
  const n3 = parseFloat(document.getElementById("nota3").value);
  const n4 = parseFloat(document.getElementById("nota4").value);

  const p1 = parseFloat(document.getElementById("porcentaje1").value);
  const p2 = parseFloat(document.getElementById("porcentaje2").value);
  const p3 = parseFloat(document.getElementById("porcentaje3").value);
  const p4 = parseFloat(document.getElementById("porcentaje4").value);

  if (
    isNaN(n1) || isNaN(n2) || isNaN(n3) || isNaN(n4) ||
    isNaN(p1) || isNaN(p2) || isNaN(p3) || isNaN(p4)
  ) {
    resultado.textContent = "Debes ingresar las 4 notas y los 4 porcentajes";
    return;
  }

  if (
    n1 < 1 || n1 > 7 ||
    n2 < 1 || n2 > 7 ||
    n3 < 1 || n3 > 7 ||
    n4 < 1 || n4 > 7
  ) {
    resultado.textContent = "Las notas deben estar entre 1.0 y 7.0";
    return;
  }

  if (
    p1 < 0 || p2 < 0 || p3 < 0 || p4 < 0 ||
    p1 > 100 || p2 > 100 || p3 > 100 || p4 > 100
  ) {
    resultado.textContent = "Los porcentajes deben estar entre 0 y 100";
    return;
  }

  const sumaPorcentajes = p1 + p2 + p3 + p4;

  if (sumaPorcentajes !== 100) {
    resultado.textContent = `La suma de los porcentajes debe ser 100%. Actualmente es ${sumaPorcentajes}%`;
    return;
  }

  const promedio = calcularPromedioPonderado(n1, p1, n2, p2, n3, p3, n4, p4);
  const estado = promedio >= 4.0 ? "Aprobado" : "Reprobado";

  resultado.textContent = `Resultado: ${promedio.toFixed(1)} - ${estado}`;
});