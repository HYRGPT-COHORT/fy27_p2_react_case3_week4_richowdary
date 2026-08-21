import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { formatCurrency, getCategoryName } from '../Utils/data';
import { useAuth } from './AuthContext';
 
const FALLBACK_IMAGE =
  'data:image/svg+xml;charset=UTF-8,%3Csvg xmlns="http://www.w3.org/2000/svg" width="600" height="400"%3E%3Crect width="100%25" height="100%25" fill="%23e2e8f0"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle" fill="%2364748b" font-family="Arial" font-size="28"%3ENo image%3C/text%3E%3C/svg%3E';
 
function ProductCard({ product, onMessage }) {
  const { currentUser, groupedCartItems, setProductQuantity } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [updating, setUpdating] = useState(false);
  const availableQuantity = Number(product.productAvailableQuantity);
  const inStock = availableQuantity > 0;
  const cartItem = groupedCartItems.find((item) => item.productId === product.productId);
  const quantity = Number(cartItem?.productQuantity ?? 0);
 
  const handleImageError = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = FALLBACK_IMAGE;
  };
 
  const changeQuantity = async (nextQuantity) => {
    if (!currentUser) {
      navigate('/login', {
        state: {
          from: location,
          reason: 'Please log in to add products to your cart.',
        },
      });
      return;
    }
 
    if (nextQuantity > availableQuantity) { //prevents from adding more quantity
      return;
    }
 
    setUpdating(true);
    try {
      await setProductQuantity(product.productId, nextQuantity);
      onMessage({
        type: 'success',
        text:
          nextQuantity > 0
            ? `${product.productName} cart quantity is now ${nextQuantity}.`
            : `${product.productName} removed from cart.`,
      });
    } catch (error) {
      onMessage({ type: 'error', text: error.message });
    } finally {
      setUpdating(false);
    }
  };
 
  return (
    <article className="product-card">
      <Link className="product-image-link" to={`/products/${product.productId}`}>
        <img
          className="product-image"
          src={product.productUrl}
          alt={product.productName}
          onError={handleImageError}
        />
      </Link>
      <div className="product-body">
        <p className="category">{getCategoryName(product)}</p>
        <h2>
          <Link to={`/products/${product.productId}`}>{product.productName}</Link>
        </h2>
        <p className="description">{product.productDescription}</p>
        <strong className="price">{formatCurrency(product.productPrice)}</strong>
        <p className={inStock ? 'stock in-stock' : 'stock out-of-stock'}>
          {inStock ? 'In Stock' : 'Out of Stock'}
        </p>
        {quantity > 0 ? (
          <div className="card-quantity" aria-label={`${product.productName} quantity`}>
            <button
              type="button"
              aria-label={`Decrease ${product.productName} quantity`}
              disabled={updating}
              onClick={() => changeQuantity(quantity - 1)}
            >
              −
            </button>
            <span aria-live="polite">{quantity}</span>
            <button
              type="button"
              aria-label={`Increase ${product.productName} quantity`}
              disabled={updating || quantity >= availableQuantity}
              onClick={() => changeQuantity(quantity + 1)}
            >
              +
            </button>
          </div>
        ) : (
          <button
            className="primary-button full-width"
            type="button"
            disabled={!inStock || updating}
            onClick={() => changeQuantity(1)}
          >
            {updating ? 'Adding...' : 'Add to Cart'}
          </button>
        )}
      </div>
    </article>
  );
}
 
export default ProductCard;