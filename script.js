function somar() {
  const n1 = parseFloat(document.getElementById("num1").value);
  const n2 = parseFloat(document.getElementById("num2").value);
  document.getElementById("resultado").innerText = "Resultado: " + (n1 + n2);
}

function subtrair() {
  const n1 = parseFloat(document.getElementById("num1").value);
  const n2 = parseFloat(document.getElementById("num2").value);
  document.getElementById("resultado").innerText = "Resultado: " + (n1 - n2);
}

function multiplicar() {
  const n1 = parseFloat(document.getElementById("num1").value);
  const n2 = parseFloat(document.getElementById("num2").value);
  document.getElementById("resultado").innerText = "Resultado: " + (n1 * n2);
}

function dividir() {
  const n1 = parseFloat(document.getElementById("num1").value);
  const n2 = parseFloat(document.getElementById("num2").value);
  if (n2 === 0) {
    document.getElementById("resultado").innerText = "Erro: divisão por zero!";
  } else {
    document.getElementById("resultado").innerText = "Resultado: " + (n1 / n2);
  }
}

