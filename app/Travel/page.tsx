
import 'bootstrap/dist/css/bootstrap.min.css';
import Image from 'next/image';

export default function TravelPage() {
    return (
        <div className="container py-5">
                        <header className="mb-5 text-center">
                                <div className="mb-4">
                                    <span className="badge bg-primary fs-5 px-3 py-2 mb-2">Travel Explorer</span>
                                </div>
                                <h1 className="display-3 fw-bold text-info mb-2">Explore The World</h1>
                                <p className="lead text-secondary">Find your next adventure with our travel packages!</p>
                        </header>
            <div className="row g-4">
                {[
                    {
                        title: 'Bali Beach Escape',
                        desc: 'Enjoy the beautiful beaches and vibrant culture of Bali.',
                        img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
                    },
                    {
                        title: 'Mountain Adventure',
                        desc: 'Experience breathtaking views and hiking trails.',
                        img: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
                    },
                    {
                        title: 'City Lights',
                        desc: 'Discover the excitement of world-famous cities.',
                        img: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=400&q=80',
                    },
                ].map((pkg, idx) => (
                    <div className="col-md-4" key={idx}>
                        <div className="card h-100 border-0 shadow-lg rounded-4 overflow-hidden">
                            <div className="ratio ratio-16x9">
                              <Image src={pkg.img} width={400} height={225} className="card-img-top object-fit-cover" alt={pkg.title} unoptimized />
                            </div>
                            <div className="card-body d-flex flex-column">
                                <h5 className="card-title fw-bold text-primary">{pkg.title}</h5>
                                <p className="card-text text-secondary">{pkg.desc}</p>
                                <a href="#" className="btn btn-info mt-auto">Book Now</a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <footer className="mt-5 text-center">
                <hr className="my-4" />
                <small className="text-muted">&copy; {new Date().getFullYear()} Travel Explorer. All rights reserved.</small>
            </footer>
        </div>
    );
}