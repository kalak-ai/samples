import { Route, Routes } from "react-router";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { About } from "./pages/About";
import { Animations } from "./pages/Animations";
import { Home } from "./pages/Home";
import { ProductDetail } from "./pages/ProductDetail";

export function App() {
  return (
    <div className="flex min-h-screen flex-col bg-surface font-sans text-ink dark:bg-night dark:text-surface">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/animations" element={<Animations />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
