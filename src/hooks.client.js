// A banner the page's own script adds once the page has loaded, outside anything Svelte renders.
// SvelteKit loads this file as a module, sometimes after the page's load event has already fired, so it checks first.
function addBanner() {
  setTimeout(() => {
    if (document.getElementById('late-banner')) return;
    const banner = document.createElement('p');
    banner.id = 'late-banner';
    banner.className = 'late-banner';
    banner.textContent = 'Added by script after load';
    document.body.append(banner);
  }, 500);
}

if (document.readyState === 'complete') addBanner();
else window.addEventListener('load', addBanner);
