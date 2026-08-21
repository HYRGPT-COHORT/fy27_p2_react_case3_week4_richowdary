import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../Components/AuthContext';
import { getOrderHistory } from '../services/api';
import { asList, formatCurrency } from '../Utils/data';
 
function OrderHistoryPage() {
  const { currentUser } = useAuth();
  const location = useLocation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
 
  useEffect(() => {
    getOrderHistory(currentUser.userId)
      .then((response) => setOrders(asList(response, ['orders', 'orderHistory', 'data'])))
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, [currentUser.userId]);
 
  return (
    <section className="panel" aria-labelledby="orders-title">
      <p className="eyebrow">Previous purchases</p>
      <h1 id="orders-title">Order History</h1>
      {location.state?.message ? (
        <p className="status success">{location.state.message}</p>
      ) : null}
      {loading ? <p className="state-panel">Loading orders...</p> : null}
      {error ? <p className="status error">{error}</p> : null}
      {!loading && !error && orders.length === 0 ? <p>No orders found.</p> : null}
      <div className="order-list">
        {orders.map((order, index) => (
          <article className="order-card" key={order.orderId ?? index}>
            <div>
              <h2>Order #{order.orderId ?? index + 1}</h2>
              <p>{order.orderDate ? new Date(order.orderDate).toLocaleDateString() : ''}</p>
            </div>
            <strong>
              {formatCurrency(order.total ?? order.totalAmount ?? order.orderTotal)}
            </strong>
            {asList(order, ['orderDetails', 'details', 'items']).length ? (
              <ul>
                {asList(order, ['orderDetails', 'details', 'items']).map((detail, detailIndex) => (
                  <li key={detail.orderDetailId ?? detail.productId ?? detailIndex}>
                    {detail.productName ?? `Product ${detail.productId}`} x {detail.quantity ?? 1}
                    {' - '}
                    {formatCurrency(detail.totalPrice ?? detail.itemPrice)}
                  </li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
 
export default OrderHistoryPage;