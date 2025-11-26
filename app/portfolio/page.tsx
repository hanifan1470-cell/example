import 'bootstrap/dist/css/bootstrap.min.css';

export default function PortfolioPage() {
  return (
    <main className="bg-light py-5">
      <div className="container">
        <div className="card shadow-lg p-4 mb-5 bg-white rounded">
          <h1 className="display-4 text-primary text-center mb-3">Portofolio</h1>
          <p className="lead text-center mb-4">Kumpulan proyek dan karya terbaik saya</p>

          <section>
            <h2 className="h4 text-secondary mb-4">Proyek Saya</h2>
            <div className="row g-4">
              <div className="col-md-6 col-lg-3">
                <div className="card h-100 border-primary">
                  <div className="card-body">
                    <h3 className="card-title text-primary">Website ecomerce</h3>
                    <p className="card-text">Website ecomerce menggunakan Next.js dan Bootstrap.</p>
                    <a href="/ecommerce" className="btn btn-outline-primary btn-sm">Lihat Proyek</a>
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <div className="card h-100 border-success">
                  <div className="card-body">
                    <h3 className="card-title text-success">Aplikasi Tugas</h3>
                    <p className="card-text">Aplikasi manajemen tugas dengan fitur drag-and-drop.</p>
                    <a href="/TaskApp" className="btn btn-outline-success btn-sm">Lihat Proyek</a>
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <div className="card h-100 border-info">
                  <div className="card-body">
                    <h3 className="card-title text-info">API Restful</h3>
                    <p className="card-text">Backend API menggunakan Node.js dan Express.</p>
                    <a href="/freelance" className="btn btn-outline-info btn-sm">Lihat Proyek</a>
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <div className="card h-100 border-warning">
                  <div className="card-body">
                    <h3 className="card-title text-warning">UI Komponen</h3>
                    <p className="card-text">Koleksi komponen UI reusable dengan Bootstrap.</p>
                    <a href="/Travel" className="btn btn-outline-warning btn-sm">Lihat Proyek</a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
