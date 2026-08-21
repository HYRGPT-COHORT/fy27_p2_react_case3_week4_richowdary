import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../Components/AuthContext';
import { checkoutCart } from '../services/api';
import { formatCurrency, getCartTotal } from '../Utils/data';
 
function CheckoutPage() {
  const { currentUser, groupedCartItems, cartSummary, refreshCart } = useAuth();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [cardNumber, setCardNumber] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
 
  if (!groupedCartItems.length) {
    return <Navigate to="/cart" replace />;
  }
 
  const placeOrder = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await checkoutCart(currentUser.userId);
      setCardNumber('');
      await refreshCart();
      navigate('/orders', {
        replace: true,
        state: { message: 'Order placed successfully.' },
      });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };
 
  return (
    <section className="panel" aria-labelledby="checkout-title">
      <p className="eyebrow">Review and pay</p>
      <h1 id="checkout-title">Checkout</h1>
      {error ? <p className="status error">{error}</p> : null}
      <ul className="review-list">
        {groupedCartItems.map((item, index) => (
          <li key={item.cartId ?? item.productId ?? index}>
            <span>{item.productName ?? item.name ?? `Product ${item.productId}`}</span>
            <span>Qty {item.productQuantity}</span>
          </li>
        ))}
      </ul>
      <p className="checkout-total">
        Total: <strong>{formatCurrency(getCartTotal(cartSummary))}</strong>
      </p>
      <form onSubmit={placeOrder}>
        <fieldset className="payment-options">
          <legend>Payment method</legend>
          <label>
            <input
              type="radio"
              name="payment"
              value="cash"
              checked={paymentMethod === 'cash'}
              onChange={() => setPaymentMethod('cash')}
            />
            Cash on Delivery
          </label>
          <label>
            <input
              type="radio"
              name="payment"
              value="card"
              checked={paymentMethod === 'card'}
              onChange={() => setPaymentMethod('card')}
            />
            Credit Card
          </label>
        </fieldset>
        {paymentMethod === 'card' ? (
          <label className="form-field">
            Card number
            <input
              type="text"
              inputMode="numeric"
              autoComplete="cc-number"
              value={cardNumber}
              onChange={(event) => setCardNumber(event.target.value)}
              placeholder="Card number"
              required
            />
            <small>Card details are used only for this form and are never stored.</small>
          </label>
        ) : null}
        <button
          className="primary-button"
          type="submit"
          disabled={submitting || (paymentMethod === 'card' && !cardNumber.trim())}
        >
          {submitting ? 'Placing Order...' : 'Place Order'}
        </button>
      </form>
    </section>
  );
}
 
export default CheckoutPage;