<!-- A locked region: CODEOWNERS at the app's root names its owners. -->
<footer class="footer">
  <p class="footer__note">© Sample Shop</p>
  <nav class="footer__links" aria-label="Footer">
    <a href="/">Home</a>
    <a href="/about">About</a>
    <a href="/animations">Animations</a>
    <a href="/pricing">Pricing</a>
    <a href="/about#careers">Careers</a>
    <a href="mailto:hello@example.com">hello@example.com</a>
  </nav>
</footer>

<style lang="scss">
  @use './styles/variables' as *;

  .footer {
    display: flex;
    justify-content: space-between;
    gap: $space-4;
    padding: $space-6 $space-4;
    border-top: 1px solid $color-border;
    color: $color-muted;
  }

  .footer__note {
    margin: 0;
    white-space: nowrap;
  }

  // The links never wrap, so at 375px the footer is wider than the page: an overflow that is there on purpose.
  .footer__links {
    display: flex;
    gap: $space-4;
    white-space: nowrap;

    a {
      color: $color-muted;
    }
  }
</style>
