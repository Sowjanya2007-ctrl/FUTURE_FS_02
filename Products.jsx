import { products } from "../data/products";
import { useCart } from "../context/CartContext";

export default function Products() {
    const { addToCart } = useCart();

    return (
        <section>
            <h2>Products</h2>
            <div className="product-grid">
                {products.map((p) => (
                    <div key={p.id} className="product-card">
                        <img src={p.image} alt={p.name} />
                        <h3>{p.name}</h3>
                        <p>₹ {p.price}</p>
                        <button className="btn" onClick={() => addToCart(p)}>
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
}
