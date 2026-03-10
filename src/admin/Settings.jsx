import React from 'react';

function SettingsView() {
  return (
    <div className="animate-fade-in pb-5">
      {/* Page Header */}
      <div className="mb-5">
        <h2 className="fw-black italic text-uppercase m-0 tracking-tighter">
          Admin <span className="text-warning">Settings</span>
        </h2>
        <p className="text-secondary small mb-0">Configure your garage platform and security preferences.</p>
      </div>

      <div className="row g-4">
        {/* Left Column: General & Store Settings */}
        <div className="col-lg-7">
          <div className="card bg-zinc-900 border-secondary rounded-0 mb-4 p-4 shadow-sm">
            <h6 className="fw-bold text-uppercase italic small mb-4 border-bottom border-secondary pb-2 text-warning">
              <i className="bi bi-shop me-2"></i>Store Configuration
            </h6>
            
            <div className="row g-3">
              <div className="col-md-6">
                <label className="x-small fw-bold text-secondary text-uppercase mb-1">Store Name</label>
                <input type="text" className="form-control form-control-sm bg-black border-secondary text-light rounded-0" defaultValue="GARAGE. MOTO PARTS" />
              </div>
              <div className="col-md-6">
                <label className="x-small fw-bold text-secondary text-uppercase mb-1">Support Email</label>
                <input type="email" className="form-control form-control-sm bg-black border-secondary text-light rounded-0" defaultValue="support@garage.ph" />
              </div>
              <div className="col-12">
                <label className="x-small fw-bold text-secondary text-uppercase mb-1">Currency Symbol</label>
                <select className="form-select form-select-sm bg-black border-secondary text-light rounded-0 w-auto">
                  <option>USD ($)</option>
                  <option>PHP (₱)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="card bg-zinc-900 border-secondary rounded-0 p-4 shadow-sm">
            <h6 className="fw-bold text-uppercase italic small mb-4 border-bottom border-secondary pb-2 text-warning">
              <i className="bi bi-gear-wide-connected me-2"></i>System Controls
            </h6>
            
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <p className="mb-0 fw-bold small text-light">Maintenance Mode</p>
                <p className="x-small text-secondary mb-0">Disable the frontend for customers while performing updates.</p>
              </div>
              <div className="form-check form-switch">
                <input className="form-check-input bg-dark border-secondary shadow-none" type="checkbox" role="switch" style={{ width: '40px', height: '20px' }} />
              </div>
            </div>

            <div className="d-flex justify-content-between align-items-center mb-0">
              <div>
                <p className="mb-0 fw-bold small text-light">Public Registration</p>
                <p className="x-small text-secondary mb-0">Allow new riders to create accounts on the site.</p>
              </div>
              <div className="form-check form-switch">
                <input className="form-check-input bg-dark border-secondary shadow-none" type="checkbox" role="switch" defaultChecked style={{ width: '40px', height: '20px' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Security & Developer */}
        <div className="col-lg-5">
          <div className="card bg-black border border-warning rounded-0 mb-4 p-4 shadow-sm">
            <h6 className="fw-bold text-uppercase italic small mb-4 border-bottom border-secondary pb-2 text-warning">
              <i className="bi bi-shield-lock me-2"></i>Admin Security
            </h6>
            
            <div className="mb-3">
              <label className="x-small fw-bold text-secondary text-uppercase mb-1">New Password</label>
              <input type="password" placeholder="••••••••" className="form-control form-control-sm bg-dark border-secondary text-light rounded-0" />
            </div>
            <div className="mb-4">
              <label className="x-small fw-bold text-secondary text-uppercase mb-1">Confirm Password</label>
              <input type="password" placeholder="••••••••" className="form-control form-control-sm bg-dark border-secondary text-light rounded-0" />
            </div>
            <button className="btn btn-warning btn-sm w-100 fw-black rounded-0">UPDATE CREDENTIALS</button>
          </div>

          <div className="card bg-zinc-900 border-secondary rounded-0 p-4 shadow-sm">
            <h6 className="fw-bold text-uppercase italic small mb-4 border-bottom border-secondary pb-2 text-secondary">
              <i className="bi bi-code-slash me-2"></i>API Keys
            </h6>
            <div className="mb-2">
              <label className="x-small fw-bold text-secondary text-uppercase mb-1">Firebase Key</label>
              <div className="input-group input-group-sm">
                <input type="text" className="form-control bg-black border-secondary text-secondary rounded-0" readOnly value="AIzaSyA_example_key_123" />
                <button className="btn btn-outline-secondary rounded-0"><i className="bi bi-clipboard"></i></button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Save Button */}
      <div className="mt-5 border-top border-secondary pt-4 text-end">
        <button className="btn btn-outline-secondary btn-sm fw-bold px-4 rounded-0 me-3">DISCARD CHANGES</button>
        <button className="btn btn-warning btn-sm fw-black px-5 rounded-0">SAVE SETTINGS</button>
      </div>
    </div>
  );
}

export default SettingsView;