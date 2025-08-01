const botao1 = document.getElementById("botao1");
const botao2 = document.getElementById("botao2");
const botao3 = document.getElementById("botao3");
const mensagem = document.getElementById("mensagem");

botao1.addEventListener("click", () => {
  mensagem.style.color = "blue";
});

botao2.addEventListener("click", () => {
  alert("Você clicou no botão 2!");
});

botao3.addEventListener("click", () => {
  mensagem.style.display = mensagem.style.display === "none" ? "block" : "none";
});