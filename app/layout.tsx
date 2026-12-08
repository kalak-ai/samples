// The global stylesheets come first, so the CSS modules of the elements come after them in the page.
import './theme.css';
import './base.css';
import './animations.css';
import Script from 'next/script';
import Footer from '../components/Footer';
import Header from '../components/Header';

export const metadata = { title: 'Sample Shop' };

// The shared layout: every page has the header and the footer.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        {/* The page's own script, outside anything React renders: it adds a banner after load. */}
        <Script src="/late-banner.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
