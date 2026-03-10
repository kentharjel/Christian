import React from 'react';

function Lighting() {
  const lightingProducts = [
    { id: 1, name: "7-Inch LED Projector Headlight", type: "Headlight", lumens: "4500LM", price: "$120" },
    { id: 2, name: "Integrated LED Tail Light", type: "Tail Light", lumens: "1200LM", price: "$65" },
    { id: 3, name: "Sequential LED Turn Signals", type: "Indicators", lumens: "800LM", price: "$45" },
    { id: 4, name: "High-Intensity Fog Pods", type: "Auxiliary", lumens: "3000LM", price: "$180" },
    { id: 5, name: "Underglow RGB Accent Kit", type: "Accent", lumens: "N/A", price: "$55" },
    { id: 6, name: "H4 LED Replacement Bulb", type: "Bulb", lumens: "6000LM", price: "$35" },
  ];

  return (
    <main className="bg-dark text-light" style={{ paddingTop: '100px', paddingBottom: '100px', minHeight: '100vh' }}>
      <div className="container">
        
        {/* Page Header */}
        <div className="row mb-5">
          <div className="col-lg-8">
            <h1 className="fw-black italic display-4 tracking-tighter text-uppercase">
              Lighting <span className="text-warning">& Vision</span>
            </h1>
            <p className="text-secondary lead">Cut through the dark with high-output LED systems and custom signal kits.</p>
          </div>
        </div>

        {/* Product Grid */}
        <div className="row g-4">
          {lightingProducts.map((item) => (
            <div className="col-md-6 col-lg-4" key={item.id}>
              <div className="card bg-black border-secondary h-100 shadow-sm overflow-hidden">
                {/* Visual Placeholder with Glow Effect */}
                <div className="text-center py-5 bg-zinc-900 border-bottom border-secondary d-flex align-items-center justify-content-center" 
                     style={{ 
                       background: 'radial-gradient(circle, rgba(255,193,7,0.1) 0%, rgba(0,0,0,1) 100%)',
                       height: '200px'
                     }}>
                  <i className="bi bi-lightbulb-fill text-warning" style={{ fontSize: '4rem', filter: 'drop-shadow(0 0 10px #ffc107)' }}></i>
                </div>

                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between mb-2">
                    <span className="badge border border-warning text-warning small text-uppercase">{item.type}</span>
                    <span className="fw-bold">{item.price}</span>
                  </div>
                  <h5 className="card-title fw-bold text-uppercase small">{item.name}</h5>
                  <div className="mt-2 mb-3">
                    <span className="text-secondary small">Brightness: </span>
                    <span className="text-light small fw-bold">{item.lumens}</span>
                  </div>
                  <p className="card-text text-secondary small mb-4">Waterproof IP67 rated. Plug-and-play installation for most models.</p>
                  <button className="btn btn-warning btn-sm mt-auto fw-bold w-100">QUICK ADD</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Technical Guide Section */}
        
        <div className="mt-5 p-4 border border-secondary rounded bg-black">
          <div className="row align-items-center">
            <div className="col-md-2 text-center mb-3 mb-md-0">
              <i className="bi bi-shield-shaded text-warning display-4"></i>
            </div>
            <div className="col-md-10">
              <h5 className="fw-bold italic text-uppercase">DOT & E-Mark Compliance</h5>
              <p className="small text-secondary m-0">
                Most of our LED headlights are DOT approved for road use. However, some auxiliary "Off-Road Only" lights may exceed legal brightness limits for street use. Check your local regulations in Cebu before installation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Lighting;