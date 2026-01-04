import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cartItems, removeFromCart, totalPrice } = useCart();

  if (cartItems.length === 0) {
    return (
      <section>
        <h2>Your Cart</h2>
        <p>Cart is empty.</p>
        <Link className="btn" to="/products">Go to Products</Link>
      </section>
    );
  }

  return (
    <section>
      <h2>Your Cart</h2>
      <div className="cart-items">
        {cartItems.map((item) => (
          <div key={item.id} className="cart-item">
            <span>{item.name} (x{item.qty})</span>
            <span>₹ {item.price * item.qty}</span>
            <button
              className="btn btn-small"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      <h3>Total: ₹ {totalPrice}</h3>
      <Link className="btn" to="/checkout">
        Proceed to Checkout
      </Link>
    </section>
  );
}
