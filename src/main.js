import { createApp } from 'vue';
import '@vuepic/vue-datepicker/dist/main.css';
import './theme.css';
import './base.css';
import App from './App.vue';
import { applyDirection, i18n, startingLanguage } from './i18n.js';
import { router } from './router.js';

const lang = startingLanguage();
i18n.global.locale.value = lang;
applyDirection(lang);

const app = createApp(App);
// Errors nobody handles reach the browser as they would without Vue, so the page's error events see them.
app.config.throwUnhandledErrorInProduction = true;
app.use(router).use(i18n).mount('#app');

// A banner the page's own script adds once the page has loaded, outside anything Vue renders.
window.addEventListener('load', () => {
  setTimeout(() => {
    if (document.getElementById('late-banner')) return;
    const banner = document.createElement('p');
    banner.id = 'late-banner';
    banner.className = 'late-banner';
    banner.textContent = 'Added by script after load';
    document.body.append(banner);
  }, 500);
});
