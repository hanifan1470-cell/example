
import 'bootstrap/dist/css/bootstrap.min.css';

export default function WebsitePribadi() {
  return (
    <main className="bg-light py-5 min-vh-100">
      <div className="container">
        <div className="card shadow-lg p-5 mb-5 bg-white rounded-4 mx-auto" style={{maxWidth: '900px'}}>
          <div className="row align-items-center mb-5">
            <div className="col text-center">
              <h1 className="display-3 fw-bold text-primary mb-2">Hanif Pratama</h1>
              <p className="fs-5 text-secondary mb-3">Web Developer &amp; UI Enthusiast</p>
              <span className="badge bg-primary bg-opacity-10 text-primary fs-6 px-4 py-2">Next.js &amp; Bootstrap</span>
            </div>
          </div>

          <section className="mb-5">
            <h2 className="h3 fw-bold text-info mb-3">Tentang Saya</h2>
            <p className="text-muted mb-4">
              Saya adalah seorang developer web yang suka membangun aplikasi modern dan UI yang menarik. Fokus pada pengembangan frontend dengan Next.js dan styling menggunakan Bootstrap.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <span className="badge bg-info bg-opacity-25 text-info fs-6">JavaScript</span>
              <span className="badge bg-primary bg-opacity-25 text-primary fs-6">React</span>
              <span className="badge bg-success bg-opacity-25 text-success fs-6">Node.js</span>
              <span className="badge bg-warning bg-opacity-25 text-warning fs-6">UI Design</span>
            </div>
          </section>

          <section className="mb-5">
            <h2 className="h3 fw-bold text-primary mb-3">Proyek Unggulan</h2>
            <div className="row g-4">
              <div className="col-md-6">
                <div className="card h-100 border-primary">
                  <div className="card-body">
                    <h3 className="card-title text-primary">Website Pribadi</h3>
                    <p className="card-text">Website portofolio menggunakan Next.js dan Bootstrap.</p>
                    <a href="/website" className="btn btn-outline-primary btn-sm">Lihat Proyek</a>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="card h-100 border-success">
                  <div className="card-body">
                    <h3 className="card-title text-success">Aplikasi Tugas</h3>
                    <p className="card-text">Aplikasi manajemen tugas dengan fitur drag-and-drop.</p>
                    <a href="/TaskApp" className="btn btn-outline-success btn-sm">Lihat Proyek</a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="h3 fw-bold text-primary mb-3">Kontak</h2>
            <ul className="list-group list-group-flush">
              <li className="list-group-item">Email: <a href="mailto:email@domain.com" className="link-primary">email@domain.com</a></li>
              <li className="list-group-item">LinkedIn: <a href="#" className="link-primary">linkedin.com/in/username</a></li>
              <li className="list-group-item">GitHub: <a href="#" className="link-primary">github.com/username</a></li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
