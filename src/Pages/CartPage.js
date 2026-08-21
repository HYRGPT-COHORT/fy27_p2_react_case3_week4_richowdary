import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../Components/AuthContext';
import { formatCurrency } from '../Utils/data';
 
const FALLBACK_IMAGE =
  'data:image/svg+xml;charset=UTF-8,%3Csvg xmlns="http://www.w3.org/2000/svg" width="600" height="400"%3E%3Crect width="100%25" height="100%25" fill="%23e2e8f0"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle" fill="%2364748b" font-family="Arial" font-size="28"%3ENo image%3C/text%3E%3C/svg%3E';
 
function CartPage() {
  const { groupedCartItems, refreshCart, setProductQuantity } = useAuth();
  const [loading, setLoading] = useState(groupedCartItems.length === 0);
  const [error, setError] = useState('');
  const [savingProductId, setSavingProductId] = useState(null);
 
  useEffect(() => {
    refreshCart()
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, [refreshCart]);
 
  const changeQuantity = async (item, nextQuantity) => {
    const availableQuantity = Number(
      item.productAvailableQuantity ?? item.availableQuantity
    );
    if (Number.isFinite(availableQuantity) && nextQuantity > availableQuantity) {
      setError(`Only ${availableQuantity} available.`);
      return;
    }
 
    setSavingProductId(item.productId);
    setError('');
    try {
      await setProductQuantity(item.productId, nextQuantity);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSavingProductId(null);
    }
  };
 
  const total = groupedCartItems.reduce(
    (sum, item) => sum + Number(item.productPrice) * Number(item.productQuantity),
    0
  );
 
  return (
    <section className="panel" aria-labelledby="cart-title">
      <p className="eyebrow">Your basket</p>
      <h1 id="cart-title">Shopping Cart</h1>
      {loading ? <p className="state-panel">Loading cart...</p> : null}
      {error ? <p className="status error">{error}</p> : null}
      {!loading && groupedCartItems.length === 0 ? (
        <div className="state-panel">
          <p>Your cart is empty.</p>
          <Link className="primary-button" to="/">
            Browse Products
          </Link>
        </div>
      ) : null}
      {groupedCartItems.length > 0 ? (
        <>
          <div className="cart-table">
            {groupedCartItems.map((item) => {
              const quantity = Number(item.productQuantity);
              const availableQuantity = Number(
                item.productAvailableQuantity ?? item.availableQuantity
              );
              const stockKnown = Number.isFinite(availableQuantity);
              const saving = savingProductId === item.productId;
 
              return (
                <article className="cart-row" key={item.productId}>
                  <img
                    className="cart-image"
                    src={item.productUrl || FALLBACK_IMAGE}
                    alt={`${item.productName} product thumbnail`}
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = FALLBACK_IMAGE;
                    }}
                  />
                  <div className="cart-product">
                    <h2>{item.productName}</h2>
                    <p>{formatCurrency(item.productPrice)} each</p>
                  </div>
                  <div className="card-quantity cart-quantity" aria-label={`${item.productName} quantity`}>
                    <button
                      type="button"
                      aria-label={`Decrease ${item.productName} quantity`}
                      disabled={saving}
                      onClick={() => changeQuantity(item, quantity - 1)}
                    >
                      −
                    </button>
                    <span aria-live="polite">{quantity}</span>
                    <button
                      type="button"
                      aria-label={`Increase ${item.productName} quantity`}
                      disabled={saving || (stockKnown && quantity >= availableQuantity)}
                      onClick={() => changeQuantity(item, quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="text-button danger"
                    type="button"
                    disabled={saving}
                    onClick={() => changeQuantity(item, 0)}
                  >
                    Remove
                  </button>
                </article>
              );
            })}
          </div>
          <div className="cart-summary">
            <span>Total</span>
            <strong>{formatCurrency(total)}</strong>
          </div>
          <div className="button-row">
            <Link className="secondary-button" to="/">
              Continue Shopping
            </Link>
            <Link className="primary-button" to="/checkout">
              Checkout
            </Link>
          </div>
        </>
      ) : null}
    </section>
  );
}
 
export default CartPage;