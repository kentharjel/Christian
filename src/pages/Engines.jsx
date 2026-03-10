import React from 'react';

function Engines() {
  const engineParts = [
    { id: 1, name: "V-Twin Performance Block", price: "$2,499", tag: "High Torque" },
    { id: 2, name: "Forged Piston Kit", price: "$350", tag: "Racing" },
    { id: 3, name: "Carbon Fiber Air Intake", price: "$180", tag: "Lightweight" },
    { id: 4, name: "High-Lift Camshaft", price: "$420", tag: "Performance" },
    { id: 5, name: "Full Gasket Rebuild Set", price: "$120", tag: "Maintenance" },
    { id: 6, name: "Oil Cooler Radiator", price: "$290", tag: "Cooling" },
  ];

  return (
    <main className="bg-dark text-light" style={{ paddingTop: '100px', paddingBottom: '100px', minHeight: '100vh' }}>
      <div className="container">
        
        {/* Header Section */}
        <div className="row mb-5">
          <div className="col-12">
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb small text-uppercase mb-2">
                <li className="breadcrumb-item"><a href="/" className="text-warning text-decoration-none">Home</a></li>
                <li className="breadcrumb-item active text-light" aria-current="page">Engines</li>
              </ol>
            </nav>
            <h1 className="fw-black italic display-4 tracking-tighter">
              ENGINE <span className="text-warning">COMPONENTS</span>
            </h1>
            <p className="text-secondary">Precision internals and performance blocks for every ride.</p>
          </div>
        </div>

        <div className="row">
          {/* Sidebar Filters */}
          <div className="col-lg-3 d-none d-lg-block">
            <div className="card bg-black border-secondary p-4 sticky-top" style={{ top: '120px', zIndex: '1' }}>
              <h5 className="fw-bold mb-4 text-warning italic">FILTER BY</h5>
              
              <div className="mb-4">
                <label className="fw-bold small text-uppercase mb-2 d-block">Brand</label>
                <div className="form-check small py-1">
                  <input className="form-check-input bg-dark border-secondary" type="checkbox" id="brand1" />
                  <label className="form-check-label" htmlFor="brand1">Yamaha</label>
                </div>
                <div className="form-check small py-1">
                  <input className="form-check-input bg-dark border-secondary" type="checkbox" id="brand2" />
                  <label className="form-check-label" htmlFor="brand2">Honda</label>
                </div>
                <div className="form-check small py-1">
                  <input className="form-check-input bg-dark border-secondary" type="checkbox" id="brand3" />
                  <label className="form-check-label" htmlFor="brand3">Kawasaki</label>
                </div>
              </div>

              <div className="mb-4">
                <label className="fw-bold small text-uppercase mb-2 d-block">Category</label>
                <select className="form-select form-select-sm bg-dark text-light border-secondary">
                  <option defaultValue>All Components</option>
                  <option>Pistons</option>
                  <option>Crankshafts</option>
                  <option>Clutches</option>
                </select>
              </div>

              <button className="btn btn-warning w-100 fw-bold btn-sm mt-3">APPLY FILTERS</button>
            </div>
          </div>

          {/* Product Grid */}
          <div className="col-lg-9">
            <div className="row g-4">
              {engineParts.map((part) => (
                <div className="col-md-6 col-xl-4" key={part.id}>
                  <div className="card bg-black border-secondary h-100 shadow-sm">
                    {/* Placeholder for Part Image */}
                    <div className="bg-secondary opacity-25 d-flex align-items-center justify-content-center" style={{ height: '200px' }}>
                      <i className="bi bi-gear-wide-connected fs-1"></i>
                    </div>
                    <div className="card-body d-flex flex-column">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <span className="badge bg-warning text-dark fw-bold small">{part.tag}</span>
                        <span className="fw-bold text-light">{part.price}</span>
                      </div>
                      <h5 className="card-title fw-bold text-uppercase small tracking-tight">{part.name}</h5>
                      <p className="card-text text-secondary small mb-4">Precision engineered for maximum performance and durability.</p>
                      <button className="btn btn-outline-warning btn-sm mt-auto fw-bold w-100">VIEW DETAILS</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Engines;