
import 'bootstrap/dist/css/bootstrap.min.css';

export default function FreelanceWebPage() {

    return (
        <main className="bg-light min-vh-100 d-flex flex-column justify-content-center align-items-center px-3">
            <section className="card shadow-lg p-5 mb-4 bg-white rounded-4 w-100" style={{maxWidth: '600px'}}>
                <h1 className="display-5 fw-bold text-primary mb-3 text-center">
                    Jasa Pembuatan Website Profesional
                </h1>
                <p className="text-secondary mb-4 text-center">
                    Kami menawarkan layanan pembuatan website yang modern, responsif, dan sesuai kebutuhan bisnis Anda. Mulai dari website pribadi, portofolio, hingga toko online.
                </p>
                <ul className="list-group mb-4">
                    <li className="list-group-item d-flex align-items-center border-0 ps-0">
                        <span className="text-success me-2">✓</span>
                        Desain menarik &amp; responsif di semua perangkat
                    </li>
                    <li className="list-group-item d-flex align-items-center border-0 ps-0">
                        <span className="text-success me-2">✓</span>
                        SEO friendly &amp; mudah dikelola
                    </li>
                    <li className="list-group-item d-flex align-items-center border-0 ps-0">
                        <span className="text-success me-2">✓</span>
                        Support &amp; maintenance website
                    </li>
                </ul>
                <a
                    href="mailto:info@jasamembuatweb.com"
                    className="btn btn-primary w-100 fw-semibold py-3"
                >
                    Konsultasi Gratis Sekarang
                </a>
            </section>
            <footer className="mt-3 text-muted text-center small">
                &copy; {new Date().getFullYear()} Jasa Membuat Web. All rights reserved.
            </footer>
        </main>
    );
}