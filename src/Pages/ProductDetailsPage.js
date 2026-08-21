import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../Components/AuthContext';
import { getProduct } from '../services/api';
import { formatCurrency, getCategoryName } from '../Utils/data';
 
const FALLBACK_IMAGE =
  'data:image/svg+xml;charset=UTF-8,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="600"%3E%3Crect width="100%25" height="100%25" fill="%23e2e8f0"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle" fill="%2364748b" font-family="Arial" font-size="32"%3ENo image%3C/text%3E%3C/svg%3E';
 
function ProductDetailsPage() {
  const { productId } = useParams();
  const { currentUser, groupedCartItems, setProductQuantity } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState(null);
  const [adding, setAdding] = useState(false);
 
  useEffect(() => {
    let active = true;
    setLoading(true);
    getProduct(productId)
      .then((response) => {
        if (active) {
          setProduct(response?.product || response);
        }
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.message);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [productId]);
 
  const handleAdd = async () => {
    if (!currentUser) {
      navigate('/login', {
        state: {
          from: location,
          reason: 'Please log in to add this product to your cart.',
        },
      });
      return;
    }
 
    setAdding(true);
    try {
      const cartItem = groupedCartItems.find((item) => item.productId === product.productId);
      const nextQuantity = Number(cartItem?.productQuantity ?? 0) + 1;
      if (nextQuantity > Number(product.productAvailableQuantity)) {
        setMessage({ type: 'error', text: 'No more stock is available.' });
        return;
      }
      await setProductQuantity(product.productId, nextQuantity);
      setMessage({ type: 'success', text: `${product.productName} added to cart.` });
    } catch (requestError) {
      setMessage({ type: 'error', text: requestError.message });
    } finally {
      setAdding(false);
    }
  };
 
  if (loading) {
    return <p className="state-panel">Loading product...</p>;
  }
  if (error || !product) {
    return <p className="state-panel error">{error || 'Product not found.'}</p>;
  }
 
  const inStock = Number(product.productAvailableQuantity) > 0;
 
  return (
    <section className="details-page" aria-labelledby="product-title">
      <img
        className="details-image"
        src={product.productUrl}
        alt={product.productName}
        onError={(event) => {
          event.currentTarget.onerror = null;
          event.currentTarget.src = FALLBACK_IMAGE;
        }}
      />
      <div className="details-content">
        <p className="category">{getCategoryName(product)}</p>
        <h1 id="product-title">{product.productName}</h1>
        <p className="details-description">{product.productDescription}</p>
        <strong className="details-price">{formatCurrency(product.productPrice)}</strong>
        <p className={inStock ? 'stock in-stock' : 'stock out-of-stock'}>
          {inStock ? 'In Stock' : 'Out of Stock'}
        </p>
        {message ? (
          <p className={`status ${message.type}`} role="status">
            {message.text}
          </p>
        ) : null}
        <div className="button-row">
          <button
            className="primary-button"
            type="button"
            disabled={!inStock || adding}
            onClick={handleAdd}
          >
            {adding ? 'Adding...' : 'Add to Cart'}
          </button>
          <Link className="secondary-button" to="/">
            Back to Products
          </Link>
        </div>
      </div>
    </section>
  );
}
 
export default ProductDetailsPage;