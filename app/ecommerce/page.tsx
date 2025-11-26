
import 'bootstrap/dist/css/bootstrap.min.css';
import Image from 'next/image';
import Link from 'next/link';

export default function EcommercePage() {
    return (
        <div className="container py-5">
            <header className="mb-5">
                <nav className="navbar navbar-expand-lg navbar-light bg-light rounded">
                    <a className="navbar-brand" href="#">E-Shop</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav ms-auto">
                            <li className="nav-item">
                                <a className="nav-link active" href="#">Home</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">Products</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">Cart</a>
                            </li>
                        </ul>
                    </div>
                </nav>
            </header>

            <section className="mb-5 text-center">
                <h1 className="display-4 fw-bold">Welcome to E-Shop</h1>
                <p className="lead">Find the best products at unbeatable prices!</p>
                <a href="#" className="btn btn-primary btn-lg">Shop Now</a>
            </section>

            <section>
                <h2 className="mb-4">Featured Products</h2>
                <div className="row g-4">
                    {[1,2,3,4].map((item) => (
                        <div className="col-md-3" key={item}>
                            <div className="card h-100 shadow-sm">
                                <Image src={`https://source.unsplash.com/300x200/?product,${item}`} width={300} height={200} className="card-img-top" alt="Product" unoptimized />
                                <div className="card-body d-flex flex-column">
                                    <h5 className="card-title">Product {item}</h5>
                                    <p className="card-text">High quality product for your needs.</p>
                                    <div className="mt-auto">
                                <span className="fw-bold text-primary">$19.99</span>
                                <Link href="/ecommerce/add_to_cart" className="btn btn-outline-primary btn-sm ms-2">Add to Cart</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <footer className="mt-5 pt-4 border-top text-center text-muted">
                &copy; {new Date().getFullYear()} E-Shop. All rights reserved.
            </footer>
        </div>
        );
    }