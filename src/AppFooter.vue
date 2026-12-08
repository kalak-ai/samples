<template>
  <footer class="footer">
    <p class="footer__note">© Sample Shop</p>
    <nav class="footer__links" aria-label="Footer">
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/about">About</RouterLink>
      <RouterLink to="/animations">Animations</RouterLink>
    </nav>
  </footer>
</template>

<style scoped>
.footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-4);
  padding: var(--space-6) var(--space-4);
  border-top: 1px solid var(--color-border);
  color: var(--color-muted);
}

.footer__note {
  margin: 0;
}

.footer__links {
  display: flex;
  gap: var(--space-3);
}

.footer__links a {
  color: var(--color-muted);
}
</style>
