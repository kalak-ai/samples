import ErrorButtons from '../components/ErrorButtons';
import LogErrorButton from '../components/LogErrorButton';
import ProductCard from '../components/ProductCard';
import SalesChart from '../components/SalesChart';
import SignupForm from '../components/SignupForm';
import VisitPicker from '../components/VisitPicker';
import { products } from '../lib/products';
import styles from './home.module.css';

export default function HomePage() {
  return (
    <div className={`page ${styles.home}`}>
      <section className={`${styles.hero} fade`} data-testid="hero">
        <video className={styles.video} src="/media/sample.webm" autoPlay muted loop playsInline width="480" height="270" />
        <div className={styles.heroText}>
          <h1>Welcome back</h1>
          <p className={styles.tagline}>Useful things for the kitchen</p>
          <p data-testid="total">
            Total: <strong>12</strong> items
          </p>
          <a className="button" href="#products">
            Shop the collection
          </a>
          <p className="banner">Free shipping on orders over $50 this week</p>
        </div>
      </section>

      <label className={styles.search}>
        Search
        <input className="field" type="search" placeholder="Search products" />
      </label>

      <section id="products" className={styles.cardList} data-testid="card-list">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </section>

      <div className={styles.columns}>
        <SignupForm />

        <section>
          <h2>Plan a visit</h2>
          <VisitPicker />
        </section>

        <section>
          <h2>Our sales</h2>
          <SalesChart />
        </section>
      </div>

      <section className={styles.try}>
        <h2>For testing</h2>
        <ErrorButtons />
        <LogErrorButton />
      </section>
    </div>
  );
}
