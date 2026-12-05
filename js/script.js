const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const aberto = navigation.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(aberto));
    menuButton.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menu");
    });
  });
}

const ano = document.getElementById("current-year");
if (ano) ano.textContent = new Date().getFullYear();

const formulario = document.querySelector("form");
const mensagemRetorno = document.getElementById("mensagem-retorno");

if (formulario && mensagemRetorno) {
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nome = formulario.querySelector('input[type="text"]').value.trim();
    const email = formulario.querySelector('input[type="email"]').value.trim();

    if (nome === "" || email === "") {
      mensagemRetorno.textContent = "Por favor, preencha seu nome e e-mail corretamente.";
      mensagemRetorno.style.color = "#dc2626";
    } else if (!formulario.checkValidity()) {
      mensagemRetorno.textContent = "Confira os campos e informe um e-mail válido antes de enviar.";
      mensagemRetorno.style.color = "#dc2626";
      formulario.reportValidity();
    } else {
      mensagemRetorno.textContent = `Obrigado pelo contato, ${nome}! Sua mensagem foi registrada com sucesso.`;
      mensagemRetorno.style.color = "#16a34a";
      formulario.reset();
    }
  });
}
