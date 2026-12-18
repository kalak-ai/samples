// The home page's script. Loaded from a file, so the page's Content-Security-Policy allows it.

// Each card's "More" opens its detail on the same page.
for (const button of document.querySelectorAll('.card__more')) {
  button.addEventListener('click', () => {
    const detail = document.getElementById(button.getAttribute('aria-controls'));
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    detail.hidden = !open;
  });
}

// Sending the form shows the toast "Saved", which comes in with a CSS transition.
const toast = document.querySelector('.toast');
let toastTimer;
document.querySelector('form.signup').addEventListener('submit', (event) => {
  event.preventDefault();
  toast.classList.add('toast--shown');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('toast--shown'), 3000);
});

// The canvas: four glaze colours.
const swatches = document.getElementById('swatches');
const context = swatches.getContext('2d');
['#c47f3d', '#5b7f6a', '#3f5d8a', '#a14b4b'].forEach((colour, i) => {
  context.fillStyle = colour;
  context.fillRect(i * 60, 0, 60, 60);
});

// Errors nobody handles.
document.getElementById('throw-an-error').addEventListener('click', () => {
  throw new Error('Boom');
});
document.getElementById('reject-a-promise').addEventListener('click', () => {
  Promise.reject(new Error('Nobody handles this'));
});

// An element added by the page's own script after it has loaded.
window.addEventListener('load', () => {
  setTimeout(() => {
    if (document.getElementById('late-banner')) return;
    const banner = document.createElement('p');
    banner.id = 'late-banner';
    banner.className = 'late-banner';
    banner.textContent = 'Added by script after load';
    document.querySelector('.hero').after(banner);
  }, 500);
});
