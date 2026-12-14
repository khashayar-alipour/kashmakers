(function () {
  document.documentElement.classList.add('js');
  try {
    if (localStorage.getItem('km-theme') === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  } catch (e) {}
})();
