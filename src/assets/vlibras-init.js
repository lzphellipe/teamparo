// Inicializa o widget VLibras após o carregamento da página.
// Fica em arquivo externo (e não inline) para que a Content-Security-Policy
// não precise liberar 'unsafe-inline' em scripts.
window.addEventListener('load', function () {
  try {
    new window.VLibras.Widget('https://vlibras.gov.br/app');
  } catch (e) {
    /* VLibras indisponível — o site segue funcionando normalmente. */
  }
});
