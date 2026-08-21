import { useEffect, useMemo, useState } from 'react';
import ProductCard from '../Components/ProductCard';
import { getProducts } from '../services/api';
import { asList, getCategoryName } from '../Utils/data';
 
function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState(null);
 
  const loadProducts = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getProducts();
      setProducts(asList(response, ['products', 'data']));
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };
 
  useEffect(() => {
    loadProducts();
  }, []);
 
  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) {
      return products;
    }
    return products.filter(
      (product) =>
        product.productName?.toLowerCase().includes(term) ||
        getCategoryName(product).toLowerCase().includes(term)
    );
  }, [products, search]);
 
  return (
    <section aria-labelledby="products-title">
      <div className="page-heading">
        <p className="eyebrow">Online shopping application</p>
        <h1 id="products-title">Shop products</h1>
        <p>Search by product name or category from the current database inventory.</p>
      </div>
 
      {message ? (
        <p className={`status ${message.type}`} role="status">
          {message.text}
        </p>
      ) : null}
 
      <label className="search-field" htmlFor="product-search">
        <span>Search products</span>
        <input
          id="product-search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by name or category"
        />
      </label>
 
      {loading ? <p className="state-panel">Loading products...</p> : null}
      {error ? (
        <div className="state-panel" role="alert">
          <p>{error}</p>
          <button className="primary-button" type="button" onClick={loadProducts}>
            Try again
          </button>
        </div>
      ) : null}
      {!loading && !error && products.length === 0 ? (
        <p className="state-panel">No products are currently available.</p>
      ) : null}
      {!loading && products.length > 0 && filteredProducts.length === 0 ? (
        <p className="state-panel">No products match your search.</p>
      ) : null}
 
      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.productId} product={product} onMessage={setMessage} />
        ))}
      </div>
    </section>
  );
}
 
export default ProductsPage;