const form = document.getElementById("form");
const resultado = document.createElement("p");
form.appendChild(resultado);

function faixaEtaria(idade) {
  if (idade >= 0 && idade < 15) {
    return "Criança";
  } else if (idade >= 15 && idade < 30) {
    return "Jovem";
  } else if (idade >= 30 && idade < 60) {
    return "Adulto";
  } else {
    return "Idoso";
  }
}

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const idade = Number(document.getElementById("idade").value);
  resultado.innerHTML = `<p>${faixaEtaria(idade)}</p>`;
});
