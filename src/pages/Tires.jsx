import React from 'react';

function TiresAndWheels() {
  const products = [
    { id: 1, name: "Sport-Radial RS", size: "120/70 ZR17", price: "$189", type: "Street" },
    { id: 2, name: "Terra-Grip Knobby", size: "90/90 - 21", price: "$145", type: "Off-Road" },
    { id: 3, name: "Magnum Alloy Rim", size: "17-inch Rear", price: "$420", type: "Wheel" },
    { id: 4, name: "Rain-Master Pro", size: "180/55 ZR17", price: "$210", type: "All-Weather" },
    { id: 5, name: "Chrome Spoke Set", size: "Universal Fit", price: "$85", type: "Accessory" },
    { id: 6, name: "Circuit Slick V3", size: "190/55 ZR17", price: "$299", type: "Track" },
  ];

  return (
    <main className="bg-dark text-light" style={{ paddingTop: '100px', paddingBottom: '100px', minHeight: '100vh' }}>
      <div className="container">
        
        {/* Page Header & Quick Search */}
        <div className="row mb-5 align-items-end">
          <div className="col-lg-6">
            <h1 className="fw-black italic display-4 tracking-tighter">
              TIRES & <span className="text-warning">WHEELS</span>
            </h1>
            <p className="text-secondary mb-0">High-performance rubber and lightweight alloy rims for maximum grip.</p>
          </div>
          <div className="col-lg-6 mt-3 mt-lg-0">
            <div className="bg-black p-3 border border-secondary rounded">
              <div className="row g-2">
                <div className="col-5">
                  <select className="form-select form-select-sm bg-dark text-light border-secondary">
                    <option>Select Width</option>
                    <option>120</option>
                    <option>180</option>
                  </select>
                </div>
                <div className="col-5">
                  <select className="form-select form-select-sm bg-dark text-light border-secondary">
                    <option>Rim Size</option>
                    <option>17"</option>
                    <option>19"</option>
                    <option>21"</option>
                  </select>
                </div>
                <div className="col-2">
                  <button className="btn btn-warning btn-sm w-100"><i className="bi bi-search"></i></button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="row g-4">
          {products.map((item) => (
            <div className="col-sm-6 col-lg-4" key={item.id}>
              <div className="card bg-black border-secondary h-100 shadow-sm position-relative">
                {/* Product Type Badge */}
                <div className="position-absolute top-0 end-0 p-2">
                  <span className="badge bg-dark border border-warning text-warning">{item.type}</span>
                </div>
                
                {/* Visual Placeholder */}
                <div className="text-center py-5 border-bottom border-secondary bg-zinc-900" style={{ opacity: '0.8' }}>
                  <i className="bi bi-disc-fill text-secondary" style={{ fontSize: '5rem' }}></i>
                </div>

                <div className="card-body">
                  <h5 className="fw-bold mb-1">{item.name}</h5>
                  <p className="text-warning small fw-bold mb-2">{item.size}</p>
                  <p className="text-secondary small">Engineered for stability at high speeds and superior cornering control.</p>
                  
                  <div className="d-flex justify-content-between align-items-center mt-4">
                    <span className="fs-5 fw-black">{item.price}</span>
                    <button className="btn btn-sm btn-warning fw-bold px-3">ADD TO LIST</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tire Maintenance Info */}
        <div className="mt-5 p-4 bg-black border-start border-warning border-4 shadow">
          <h5 className="fw-bold italic">PRO TIP: CHECK YOUR TREAD</h5>
          <p className="small text-secondary m-0">
            Always inspect your tire pressure and tread depth before long rides. Look for the "Wear Bar" indicators located inside the main grooves of the tire.
          </p>
        </div>
      </div>
    </main>
  );
}

export default TiresAndWheels;