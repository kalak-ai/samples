import { createRouter, createWebHistory } from 'vue-router';
import AboutPage from './pages/AboutPage.vue';
import AnimationsPage from './pages/AnimationsPage.vue';
import HomePage from './pages/HomePage.vue';
import ProductPage from './pages/ProductPage.vue';

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomePage },
    { path: '/about', component: AboutPage },
    { path: '/products/:slug', component: ProductPage, props: true },
    { path: '/animations', component: AnimationsPage },
  ],
});
