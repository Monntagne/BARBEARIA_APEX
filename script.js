// ===== Menu Responsivo =====
const botaoMenu = document.getElementById("botao-menu");
const menu = document.getElementById("menu");

if (botaoMenu && menu) {
  botaoMenu.addEventListener("click", () => {
    menu.classList.toggle("mostrar");
    botaoMenu.setAttribute(
      "aria-expanded",
      menu.classList.contains("mostrar")
    );
  });
}

// ===== Atualiza o ano no rodapé =====
const ano = document.getElementById("ano");
if (ano) {
  ano.textContent = new Date().getFullYear();
}
