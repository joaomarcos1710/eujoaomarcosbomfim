/* Botão "Copiar e-mail": útil no navegador do Instagram, onde o mailto nem sempre abre. */
document.querySelectorAll("[data-copiar]").forEach(function (b) {
  b.addEventListener("click", function () {
    var texto = b.getAttribute("data-copiar"), original = b.textContent;
    function ok() { b.textContent = "E-mail copiado"; setTimeout(function () { b.textContent = original; }, 2000); }
    function falhou() { window.prompt("Copie o e-mail:", texto); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texto).then(ok, falhou);
    } else { falhou(); }
  });
});
