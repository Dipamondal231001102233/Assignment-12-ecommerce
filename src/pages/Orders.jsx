import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { selectOrders } from "../features/orders/orderSlice";

function Orders() {
  const orders = useSelector(selectOrders);

  return (
    <div className="orders-page">
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <h2>No orders yet!</h2>
          <p>Your placed orders will appear here.</p>
          <Link to="/">Start Shopping</Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div className="order-card" key={order.id}>
              <h3>Order #{order.id}</h3>
              <p>Date: {order.date}</p>
              <p>Delivery Address: {order.address}</p>
              <p>Items: {order.items.length}</p>
              <h3>Total: ${order.total.toFixed(2)}</h3>

              <ul>
                {order.items.map((item) => (
                  <li key={item.id}>
                    {item.title} × {item.quantity}
                  </li>
                ))}
              </ul>

              <p className="order-status">Order Confirmed ✓</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Orders;