import React from 'react';

function DashboardView() {
  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-end mb-5">
        <div>
          <h2 className="fw-black italic text-uppercase m-0 tracking-tighter">
            System <span className="text-warning">Overview</span>
          </h2>
          <p className="text-secondary small mb-0">Real-time performance and inventory tracking.</p>
        </div>
        <div className="text-end">
          <span className="badge border border-secondary text-secondary small px-3 py-2">
            <i className="bi bi-clock me-2"></i>UPDATED: JUST NOW
          </span>
        </div>
      </div>

      {/* Primary Stats Cards */}
      <div className="row g-4 mb-5">
        <div className="col-md-3">
          <div className="card bg-zinc-900 border-secondary h-100 p-3 shadow-sm">
            <div className="d-flex justify-content-between align-items-start mb-3">
              <i className="bi bi-currency-dollar text-warning fs-4"></i>
              <span className="text-success small fw-bold">+12%</span>
            </div>
            <small className="text-secondary fw-bold text-uppercase x-small">Monthly Revenue</small>
            <h3 className="fw-black m-0">$42,850</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-zinc-900 border-secondary h-100 p-3 shadow-sm">
            <div className="d-flex justify-content-between align-items-start mb-3">
              <i className="bi bi-cart-check text-warning fs-4"></i>
              <span className="text-warning small fw-bold">8 New</span>
            </div>
            <small className="text-secondary fw-bold text-uppercase x-small">Active Orders</small>
            <h3 className="fw-black m-0">156</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-zinc-900 border-secondary h-100 p-3 shadow-sm">
            <div className="d-flex justify-content-between align-items-start mb-3">
              <i className="bi bi-people text-warning fs-4"></i>
              <span className="text-success small fw-bold">+5%</span>
            </div>
            <small className="text-secondary fw-bold text-uppercase x-small">Total Riders</small>
            <h3 className="fw-black m-0">1,204</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-zinc-900 border-secondary h-100 p-3 shadow-sm">
            <div className="d-flex justify-content-between align-items-start mb-3">
              <i className="bi bi-exclamation-triangle text-danger fs-4"></i>
              <span className="text-danger small fw-bold">Low</span>
            </div>
            <small className="text-secondary fw-bold text-uppercase x-small">Stock Alerts</small>
            <h3 className="fw-black m-0">04</h3>
          </div>
        </div>
      </div>

      {/* Secondary Row: Activity & Inventory */}
      <div className="row g-4">
        {/* Recent Activity Table */}
        <div className="col-lg-8">
          <div className="card bg-black border-secondary rounded-0 h-100">
            <div className="card-header bg-zinc-900 border-secondary py-3 d-flex justify-content-between align-items-center">
              <h6 className="m-0 fw-bold text-uppercase italic small">Recent Transactions</h6>
              <button className="btn btn-link text-warning text-decoration-none p-0 small">View All</button>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-dark table-hover m-0 align-middle small">
                  <thead className="text-secondary text-uppercase border-secondary">
                    <tr style={{ fontSize: '0.75rem' }}>
                      <th className="px-4 py-3 border-0">Order ID</th>
                      <th className="border-0">Customer</th>
                      <th className="border-0">Item</th>
                      <th className="border-0">Amount</th>
                      <th className="text-end px-4 border-0">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="px-4 text-secondary">#GRG-7721</td>
                      <td className="fw-bold">Kent Alibango</td>
                      <td>V-Twin Engine Block</td>
                      <td className="fw-bold">$2,499</td>
                      <td className="text-end px-4"><span className="badge bg-success-subtle text-success border border-success px-2 py-1">PAID</span></td>
                    </tr>
                    <tr>
                      <td className="px-4 text-secondary">#GRG-7722</td>
                      <td className="fw-bold">Juan Dela Cruz</td>
                      <td>LED Projector Kit</td>
                      <td className="fw-bold">$120</td>
                      <td className="text-end px-4"><span className="badge bg-warning-subtle text-warning border border-warning px-2 py-1">PENDING</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Inventory Summary */}
        <div className="col-lg-4">
          <div className="card bg-black border-secondary rounded-0 h-100">
            <div className="card-header bg-zinc-900 border-secondary py-3">
              <h6 className="m-0 fw-bold text-uppercase italic small">Inventory Health</h6>
            </div>
            <div className="card-body">
              <div className="mb-4">
                <div className="d-flex justify-content-between mb-1">
                  <span className="small text-uppercase fw-bold">Engines</span>
                  <span className="small text-warning">85%</span>
                </div>
                <div className="progress bg-dark rounded-0" style={{ height: '6px' }}>
                  <div className="progress-bar bg-warning" style={{ width: '85%' }}></div>
                </div>
              </div>
              <div className="mb-4">
                <div className="d-flex justify-content-between mb-1">
                  <span className="small text-uppercase fw-bold">Exhausts</span>
                  <span className="small text-warning">42%</span>
                </div>
                <div className="progress bg-dark rounded-0" style={{ height: '6px' }}>
                  <div className="progress-bar bg-warning" style={{ width: '42%' }}></div>
                </div>
              </div>
              <div className="mb-0">
                <div className="d-flex justify-content-between mb-1">
                  <span className="small text-uppercase fw-bold">Tires</span>
                  <span className="small text-danger">12%</span>
                </div>
                <div className="progress bg-dark rounded-0" style={{ height: '6px' }}>
                  <div className="progress-bar bg-danger" style={{ width: '12%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardView;