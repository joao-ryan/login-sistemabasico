// Loading Screen Script
window.addEventListener('load', function () {
  const loadingScreen = document.getElementById('loadingScreen');

  // Simula carregamento (2 segundos)
  setTimeout(function () {
    loadingScreen.classList.add('hidden');

    // Remove o elemento do DOM após a transição
    setTimeout(function () {
      loadingScreen.remove();
    }, 500);
  }, 2000);
});
