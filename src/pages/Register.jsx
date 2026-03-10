import React from 'react';

function Register() {
  return (
    <main className="bg-dark text-light" style={{ paddingTop: '100px', paddingBottom: '100px', minHeight: '100vh' }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-10 col-lg-9 shadow-lg border border-secondary rounded-0 overflow-hidden">
            <div className="row">
              {/* Form Side */}
              <div className="col-md-7 bg-black p-5">
                <h2 className="fw-black italic mb-4 text-uppercase">Join the <span className="text-warning">Crew</span></h2>
                <form className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label small fw-bold text-uppercase text-secondary">Full Name</label>
                    <input type="text" className="form-control bg-dark border-secondary text-light rounded-0" placeholder="Juan Dela Cruz" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-bold text-uppercase text-secondary">Username</label>
                    <input type="text" className="form-control bg-dark border-secondary text-light rounded-0" placeholder="Rider_01" />
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-bold text-uppercase text-secondary">Email</label>
                    <input type="email" className="form-control bg-dark border-secondary text-light rounded-0" placeholder="email@example.com" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-bold text-uppercase text-secondary">Password</label>
                    <input type="password" className="form-control bg-dark border-secondary text-light rounded-0" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-bold text-uppercase text-secondary">Motorcycle Model</label>
                    <input type="text" className="form-control bg-dark border-secondary text-light rounded-0" placeholder="e.g. Yamaha MT-07" />
                  </div>
                  <div className="col-12 mt-4">
                    <div className="form-check small mb-3">
                      <input className="form-check-input bg-dark border-secondary" type="checkbox" id="terms" required />
                      <label className="form-check-label text-secondary" htmlFor="terms">
                        I agree to the Garage Terms of Service and Privacy Policy.
                      </label>
                    </div>
                    <button className="btn btn-warning w-100 fw-black rounded-0 py-2">CREATE ACCOUNT</button>
                  </div>
                </form>
              </div>

              {/* Sidebar Info */}
              <div className="col-md-5 bg-zinc-900 p-5 d-flex flex-column justify-content-center border-start border-secondary">
                <h5 className="fw-bold text-warning mb-3">WHY REGISTER?</h5>
                <ul className="list-unstyled small text-secondary">
                  <li className="mb-3"><i className="bi bi-check2-circle text-warning me-2"></i> Track your part orders</li>
                  <li className="mb-3"><i className="bi bi-check2-circle text-warning me-2"></i> Save your bike specs for easy fitment</li>
                  <li className="mb-3"><i className="bi bi-check2-circle text-warning me-2"></i> Early access to flash sales</li>
                  <li><i className="bi bi-check2-circle text-warning me-2"></i> Exclusive rider community deals</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Register;