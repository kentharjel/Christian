import React from 'react';

function Home() {
  return (
    /* padding-top matches the height of your fixed navbar 
       padding-bottom matches the height of your fixed footer */
    <main className="bg-dark text-light" style={{ paddingTop: '90px', paddingBottom: '80px', minHeight: '100vh' }}>
      
      {/* Hero Section */}
      <section className="py-5 mb-5 shadow-sm" style={{ 
        background: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url("https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1600&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderBottom: '2px solid #ffc107'
      }}>
        <div className="container py-5 text-center">
          <h1 className="display-2 fw-black italic text-uppercase tracking-tighter mb-3">
            Built for <span className="text-warning">Speed.</span>
          </h1>
          <p className="lead fw-semibold mb-4 mx-auto" style={{ maxWidth: '600px' }}>
            Premium motorcycle parts, performance exhausts, and high-traction tires. 
            Upgrade your ride at the Garage.
          </p>
          <div className="d-flex justify-content-center gap-3">
            <button className="btn btn-warning btn-lg px-5 fw-bold rounded-0">SHOP NOW</button>
            <button className="btn btn-outline-light btn-lg px-5 fw-bold rounded-0">VIEW DEALS</button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <div className="container">
        <div className="d-flex align-items-center mb-4">
          <h2 className="fw-bold text-uppercase m-0">Browse <span className="text-warning">Categories</span></h2>
          <div className="flex-grow-1 ms-3 border-bottom border-secondary opacity-25"></div>
        </div>

        <div className="row g-4 text-center">
          {/* Engines */}
          <div className="col-md-4">
            <div className="card bg-black border-secondary h-100 hover-zoom overflow-hidden">
              <div className="card-body p-5">
                <i className="bi bi-gear-wide-connected text-warning fs-1 mb-3"></i>
                <h4 className="fw-bold">ENGINES</h4>
                <p className="text-secondary small">Performance blocks and internal components.</p>
                <a href="#engines" className="btn btn-sm btn-outline-warning mt-2 px-4">Browse</a>
              </div>
            </div>
          </div>

          {/* Exhausts */}
          <div className="col-md-4">
            <div className="card bg-black border-secondary h-100 hover-zoom overflow-hidden">
              <div className="card-body p-5">
                <i className="bi bi-wind text-warning fs-1 mb-3"></i>
                <h4 className="fw-bold">EXHAUSTS</h4>
                <p className="text-secondary small">Full systems and slip-ons for better sound.</p>
                <a href="#exhaust" className="btn btn-sm btn-outline-warning mt-2 px-4">Browse</a>
              </div>
            </div>
          </div>

          {/* Tires */}
          <div className="col-md-4">
            <div className="card bg-black border-secondary h-100 hover-zoom overflow-hidden">
              <div className="card-body p-5">
                <i className="bi bi-disc text-warning fs-1 mb-3"></i>
                <h4 className="fw-bold">TIRES</h4>
                <p className="text-secondary small">High-grip street and off-road rubber.</p>
                <a href="#tires" className="btn btn-sm btn-outline-warning mt-2 px-4">Browse</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter / CTA Section */}
      <div className="container mt-5 pt-5 pb-4">
        <div className="bg-warning p-4 rounded text-dark d-flex flex-column flex-md-row align-items-center justify-content-between">
          <h4 className="fw-black m-0 mb-3 mb-md-0 italic">JOIN THE CREW FOR 10% OFF</h4>
          <div className="d-flex gap-2">
            <input type="email" className="form-control border-dark bg-transparent placeholder-dark" placeholder="Enter Email" />
            <button className="btn btn-dark fw-bold">SUBSCRIBE</button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Home;