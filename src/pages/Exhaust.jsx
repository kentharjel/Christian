import React from 'react';

function Exhaust() {
  const exhausts = [
    { id: 1, name: "Titanium Full System", brand: "Akrapovic", price: "$1,250", sound: "Aggressive" },
    { id: 2, name: "Carbon Fiber Slip-On", brand: "Yoshimura", price: "$640", sound: "Deep/Bassy" },
    { id: 3, name: "GP-Style Shorty", brand: "SC-Project", price: "$890", sound: "Racing/Loud" },
    { id: 4, name: "Black Edition Duals", brand: "Vance & Hines", price: "$920", sound: "Low-Rumble" },
    { id: 5, name: "Heat-Shield Plate", brand: "Universal", price: "$45", sound: "N/A" },
    { id: 6, name: "Baffle Core Insert", brand: "Garage Custom", price: "$30", sound: "Quiet" },
  ];

  return (
    <main className="bg-dark text-light" style={{ paddingTop: '100px', paddingBottom: '100px', minHeight: '100vh' }}>
      <div className="container">
        
        {/* Header Section */}
        <div className="row mb-5">
          <div className="col-lg-8">
            <h1 className="fw-black italic display-4 tracking-tighter text-uppercase">
              Exhaust <span className="text-warning">Systems</span>
            </h1>
            <p className="text-secondary lead">Maximize your horsepower and refine your engine's signature sound.</p>
          </div>
        </div>

        {/* Comparison Header */}
        <div className="row g-4 mb-5">
          {exhausts.filter(ex => ex.sound !== "N/A").slice(0, 3).map((item) => (
            <div className="col-md-4" key={item.id}>
              <div className="card bg-black border-warning border-top-0 border-end-0 border-bottom-0 border-4 h-100">
                <div className="card-body">
                  <h6 className="text-warning small fw-bold text-uppercase">{item.brand}</h6>
                  <h5 className="fw-bold mb-3">{item.name}</h5>
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <span className="small text-secondary">SOUND:</span>
                    <span className="badge bg-secondary text-uppercase" style={{fontSize: '0.7rem'}}>{item.sound}</span>
                  </div>
                  <p className="fs-4 fw-black m-0">{item.price}</p>
                  <button className="btn btn-warning btn-sm w-100 mt-3 fw-bold">ADD TO CART</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Full Listing Table */}
        <div className="mt-5">
          <h4 className="fw-bold italic text-uppercase mb-4">Detailed <span className="text-warning">Specs</span></h4>
          <div className="table-responsive">
            <table className="table table-dark table-hover border-secondary align-middle">
              <thead>
                <tr className="text-warning small text-uppercase">
                  <th>Part Name</th>
                  <th>Brand</th>
                  <th>Sound Profile</th>
                  <th>Material</th>
                  <th>Price</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {exhausts.map((ex) => (
                  <tr key={ex.id}>
                    <td className="fw-bold">{ex.name}</td>
                    <td>{ex.brand}</td>
                    <td><span className="text-secondary">{ex.sound}</span></td>
                    <td className="small text-uppercase">Stainless / Carbon</td>
                    <td className="fw-bold">{ex.price}</td>
                    <td>
                      <button className="btn btn-outline-warning btn-sm">Details</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tech Note */}
        <div className="mt-5 p-4 border border-secondary rounded bg-black d-flex align-items-start gap-3">
          <i className="bi bi-info-circle-fill text-warning fs-3"></i>
          <div>
            <h6 className="fw-bold text-uppercase m-0">Fuel Mapping Required</h6>
            <p className="small text-secondary m-0">Installing a full exhaust system may require an ECU re-flash or a fuel controller to maintain optimal engine performance and prevent lean-running conditions.</p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Exhaust;