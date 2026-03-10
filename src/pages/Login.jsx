import React from 'react';

function Login() {
  return (
    <main className="bg-dark text-light" style={{ paddingTop: '100px', paddingBottom: '100px', minHeight: '100vh' }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-10 col-lg-8 shadow-lg overflow-hidden border border-secondary rounded-0">
            <div className="row">
              {/* Visual Side */}
              <div className="col-md-6 d-none d-md-block" style={{ 
                background: 'linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url("https://images.unsplash.com/photo-1614165933026-0750fcd503e8?auto=format&fit=crop&w=800&q=80")',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}>
                <div className="h-100 d-flex flex-column justify-content-end p-4">
                  <h4 className="fw-black italic text-warning">WELCOME BACK.</h4>
                  <p className="small">Access your orders and saved parts.</p>
                </div>
              </div>

              {/* Form Side */}
              <div className="col-md-6 bg-black p-5">
                <h2 className="fw-black italic mb-4 text-uppercase">Login</h2>
                <form>
                  <div className="mb-3">
                    <label className="form-label small fw-bold text-uppercase text-secondary">Email Address</label>
                    <input type="email" className="form-control bg-dark border-secondary text-light rounded-0" placeholder="rider@garage.com" />
                  </div>
                  <div className="mb-4">
                    <label className="form-label small fw-bold text-uppercase text-secondary">Password</label>
                    <input type="password" className="form-control bg-dark border-secondary text-light rounded-0" placeholder="••••••••" />
                  </div>
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <div className="form-check small">
                      <input className="form-check-input bg-dark border-secondary" type="checkbox" id="remember" />
                      <label className="form-check-label" htmlFor="remember">Stay Logged In</label>
                    </div>
                    <a href="#forgot" className="text-warning small text-decoration-none">Forgot?</a>
                  </div>
                  <button className="btn btn-warning w-100 fw-black rounded-0 py-2 mb-3">ACCESS GARAGE</button>
                  <p className="text-center small text-secondary">
                    New rider? <a href="#register" className="text-warning text-decoration-none">Create Account</a>
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Login;