// A banner the page's own script adds once the page has loaded, outside anything React renders.
(function () {
  function add() {
    setTimeout(function () {
      if (document.getElementById('late-banner')) return;
      var banner = document.createElement('p');
      banner.id = 'late-banner';
      banner.className = 'late-banner';
      banner.textContent = 'Added by script after load';
      document.body.append(banner);
    }, 500);
  }
  if (document.readyState === 'complete') add();
  else window.addEventListener('load', add);
})();
