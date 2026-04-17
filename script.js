// função de entrar no site
function entrar() {
  // pega os valores digitados
  const nome = document.getElementById("nome").value.trim();
  const idadeTexto = document.getElementById("idade").value.trim();

  // transforma a idade em número
  const idade = Number(idadeTexto);

  // verifica se o nome está vazio
  if (nome === "") {
    alert("Preencha seu nome.");
    return;
  }

  // verifica se a idade não é número
  if (idadeTexto === "" || Number.isNaN(idade)) {
    alert("Inválido");
    return;
  }

  // verifica se a idade está fora do limite
  if (idade < 5 || idade > 199) {
    alert("Impossível");
    return;
  }

  // esconde o login
  document.getElementById("loginBox").style.display = "none";

  // mostra o site
  document.getElementById("site").style.display = "flex";
}

// função para testar alteração visual
function alterarFundo() {
  // muda o fundo da página
  document.body.style.backgroundColor = "black";

  // muda a cor do título
  document.getElementById("titulo").style.color = "red";
}