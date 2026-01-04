import { Link } from "react-router-dom";

export default function Home() {
    return (
        <section className="home">
            <h1>Welcome to MyShop</h1>
            <p>Your simple demo e-commerce website built with React.</p>
            <Link className="btn" to="/products">
                Shop Now
            </Link>
        </section>
    );
}
