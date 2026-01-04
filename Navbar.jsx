import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
    const { cartItems } = useCart();
    const count = cartItems.reduce((sum, item) => sum + item.qty, 0);

    return (
        <nav className="navbar">
            <div className="nav-logo">
                <Link to="/">MyShop</Link>
            </div>
            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/products">Products</Link>
                <Link to="/cart">Cart ({count})</Link>
                <Link to="/checkout">Checkout</Link>
            </div>
        </nav>
    );
}
