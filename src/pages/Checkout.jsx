import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";

import { placeOrder } from "../features/orders/orderSlice";
import { clearCart, selectCartItems, selectTotal } from "../features/cart/cartSlice";

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const items = useSelector(selectCartItems);
  const total = useSelector(selectTotal);
  const status = useSelector((state) => state.orders.status);

  const [address, setAddress] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (items.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    try {
      await dispatch(
        placeOrder({
          items,
          total,
          address,
        })
      ).unwrap();

      dispatch(clearCart());
      navigate("/orders");
    } catch {
      alert("Unable to place your order. Please try again.");
    }
  };

  if (items.length === 0) {
    return (
      <div className="message">
        <h2>Your cart is empty!</h2>
        <Link to="/">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <form className="checkout-form" onSubmit={handleSubmit}>
        <h1>Checkout</h1>

        <h3>Delivery Address</h3>

        <textarea
          placeholder="Enter your complete delivery address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />

        <h3>Order Total: ${total.toFixed(2)}</h3>

        <button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Placing Order..." : "Place Order"}
        </button>
      </form>
    </div>
  );
}

export default Checkout;