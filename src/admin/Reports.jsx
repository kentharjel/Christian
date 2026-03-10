import React from 'react';

function ReportsView() {
  const topParts = [
    { id: 1, name: "V-Twin Engine Block", category: "Engines", sales: 42, revenue: "$104,958" },
    { id: 2, name: "LED Projector Headlight", category: "Lighting", sales: 128, revenue: "$15,360" },
    { id: 3, name: "Full System Exhaust Kit", category: "Exhaust", sales: 35, revenue: "$28,000" },
    { id: 4, name: "Performance Slick Tires", category: "Tires", sales: 88, revenue: "$17,600" },
  ];

  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h2 className="fw-black italic text-uppercase m-0 tracking-tighter">
            Sales <span className="text-warning">& Analytics</span>
          </h2>
          <p className="text-secondary small mb-0">Financial performance and inventory movement reports.</p>
        </div>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-secondary btn-sm rounded-0 fw-bold px-3 text-uppercase">
            <i className="bi bi-download me-2"></i> Export CSV
          </button>
          <button className="btn btn-warning btn-sm rounded-0 fw-bold px-3 text-uppercase">
            <i className="bi bi-printer me-2"></i> Print Report
          </button>
        </div>
      </div>

      {/* Analytics Summary Row */}
      <div className="row g-4 mb-5">
        <div className="col-lg-8">
          <div className="card bg-zinc-900 border-secondary rounded-0 h-100 p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h6 className="fw-bold text-uppercase italic small m-0">Revenue Growth (Last 6 Months)</h6>
              <select className="form-select form-select-sm bg-black border-secondary text-light w-auto small">
                <option>2026</option>
                <option>2025</option>
              </select>
            </div>
            
            {/* Visual Chart Placeholder */}
            <div className="bg-black border border-secondary d-flex align-items-center justify-content-center" style={{ height: '250px' }}>
              <div className="text-center text-secondary">
                <i className="bi bi-bar-chart-line text-warning display-4 mb-2"></i>
                <p className="small text-uppercase tracking-widest fw-bold">Chart.js Component Integration Area</p>
                <span className="x-small border border-secondary px-2 py-1">Linear Scale: $0 - $50k</span>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card bg-zinc-900 border-secondary rounded-0 h-100 p-4">
            <h6 className="fw-bold text-uppercase italic small mb-4">Sales by Category</h6>
            <div className="d-flex flex-column gap-3 mt-2">
              <CategoryStat label="Engines" percentage="45" color="warning" />
              <CategoryStat label="Exhaust" percentage="25" color="warning" />
              <CategoryStat label="Lighting" percentage="20" color="secondary" />
              <CategoryStat label="Tires" percentage="10" color="secondary" />
            </div>
            <div className="mt-auto pt-4 border-top border-secondary text-center">
              <p className="x-small text-secondary mb-1">BEST PERFORMING CATEGORY</p>
              <h5 className="fw-black text-warning italic m-0">ENGINES</h5>
            </div>
          </div>
        </div>
      </div>

      {/* Top Selling Products Table */}
      <div className="card bg-black border-secondary rounded-0 mb-4">
        <div className="card-header bg-zinc-900 border-secondary py-3">
          <h6 className="m-0 fw-bold text-uppercase italic small">Top Selling Parts</h6>
        </div>
        <div className="table-responsive">
          <table className="table table-dark table-hover m-0 align-middle">
            <thead className="small text-secondary text-uppercase border-secondary">
              <tr>
                <th className="px-4 py-3">Product Name</th>
                <th>Category</th>
                <th className="text-center">Units Sold</th>
                <th className="text-end px-4">Total Revenue</th>
              </tr>
            </thead>
            <tbody className="small">
              {topParts.map((part) => (
                <tr key={part.id}>
                  <td className="px-4 fw-bold">{part.name}</td>
                  <td><span className="badge bg-dark border border-secondary text-secondary fw-normal">{part.category}</span></td>
                  <td className="text-center fw-bold text-warning">{part.sales}</td>
                  <td className="text-end px-4 fw-bold text-success">{part.revenue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Helper component for category progress bars
function CategoryStat({ label, percentage, color }) {
  return (
    <div>
      <div className="d-flex justify-content-between mb-1">
        <span className="x-small fw-bold text-uppercase">{label}</span>
        <span className="x-small fw-bold text-light">{percentage}%</span>
      </div>
      <div className="progress bg-dark rounded-0" style={{ height: '4px' }}>
        <div className={`progress-bar bg-${color}`} style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  );
}

export default ReportsView;