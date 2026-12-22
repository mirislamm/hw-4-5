import { useEffect, useState } from 'react';
import ProductCard from './components/ProductCard';
import './Product.css';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const response = await fetch('https://dummyjson.com/products', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Не удалось загрузить товары: HTTP ${response.status}`);
        }

        const data = await response.json();
        if (!Array.isArray(data.products)) {
          throw new Error('Сервер вернул некорректный список товаров');
        }

        setProducts(data.products);
      } catch (loadError) {
        if (!controller.signal.aborted) {
          setError(loadError.message || 'Не удалось загрузить товары');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProducts();
    return () => controller.abort();
  }, []);

  return (
    <main className="container">
      <h1>Товары</h1>
      {loading && <p>Загрузка товаров...</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && products.length === 0 && <p>Товары не найдены.</p>}
      {!loading && !error && products.length > 0 && (
        <section className="products">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      )}
    </main>
  );
}

export default App;
