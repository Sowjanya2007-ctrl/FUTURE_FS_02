import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function Checkout() {
    const { cartItems, totalPrice, clearCart } = useCart();
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        clearCart();
    };

    if (submitted) {
        return (
            <section>
                <h2>Order Placed</h2>
                <p>Thank you! Your demo order has been placed successfully.</p>
            </section>
        );
    }

    if (cartItems.length === 0) {
        return (
            <section>
                <h2>Checkout</h2>
                <p>No items in cart.</p>
            </section>
        );
    }

    return (
        <section className="checkout">
            <h2>Checkout</h2>
            <p>Items: {cartItems.length}</p>
            <p>Total: ₹ {totalPrice}</p>

            <form className="checkout-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Full Name</label>
                    <input required type="text" />
                </div>
                <div className="form-group">
                    <label>Address</label>
                    <input required type="text" />
                </div>
                <div className="form-group">
                    <label>City</label>
                    <input required type="text" />
                </div>
                <div className="form-group">
                    <label>Card Number</label>
                    <input required type="text" />
                </div>
                <button className="btn" type="submit">
                    Place Order
                </button>
            </form>
        </section>
    );
}
