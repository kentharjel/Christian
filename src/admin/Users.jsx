import React from 'react';

function UsersView() {
  const users = [
    { id: 1, name: "Christian Cajuelan", email: "christian@cctc.edu.ph", bike: "Yamaha MT-07", status: "Active", joined: "Mar 2026" },
    { id: 2, name: "Juan Dela Cruz", email: "juan.rider@gmail.com", bike: "Honda CB650R", status: "Active", joined: "Feb 2026" },
    { id: 3, name: "Maria Clara", email: "clara_m@outlook.com", bike: "Kawasaki Ninja 400", status: "Pending", joined: "Mar 2026" },
    { id: 4, name: "Ricardo Dalisay", email: "carding@provinciano.com", bike: "BMW R1250GS", status: "Banned", joined: "Jan 2026" },
  ];

  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h2 className="fw-black italic text-uppercase m-0 tracking-tighter">
            User <span className="text-warning">Management</span>
          </h2>
          <p className="text-secondary small mb-0">Manage rider accounts, permissions, and status.</p>
        </div>
        <button className="btn btn-warning btn-sm fw-bold px-4 rounded-0">
          <i className="bi bi-person-plus-fill me-2"></i> ADD NEW USER
        </button>
      </div>

      {/* Filter Bar */}
      <div className="card bg-zinc-900 border-secondary mb-4 rounded-0">
        <div className="card-body py-3">
          <div className="row g-3 align-items-center">
            <div className="col-md-6">
              <div className="input-group input-group-sm">
                <span className="input-group-text bg-dark border-secondary text-secondary">
                  <i className="bi bi-search"></i>
                </span>
                <input type="text" className="form-control bg-dark border-secondary text-light" placeholder="Search by name, email, or bike model..." />
              </div>
            </div>
            <div className="col-md-3">
              <select className="form-select form-select-sm bg-dark border-secondary text-light">
                <option value="">All Status</option>
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="banned">Banned</option>
              </select>
            </div>
            <div className="col-md-3">
              <button className="btn btn-outline-secondary btn-sm w-100 fw-bold">CLEAR FILTERS</button>
            </div>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="card bg-black border-secondary rounded-0 shadow-sm">
        <div className="table-responsive">
          <table className="table table-dark table-hover m-0 align-middle">
            <thead className="small text-secondary text-uppercase border-secondary bg-zinc-900">
              <tr>
                <th className="px-4 py-3">Rider Name</th>
                <th>Email Address</th>
                <th>Registered Bike</th>
                <th>Joined</th>
                <th>Status</th>
                <th className="text-end px-4">Actions</th>
              </tr>
            </thead>
            <tbody className="small">
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="px-4 fw-bold">
                    <div className="d-flex align-items-center">
                      <div className="bg-warning text-dark rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '32px', height: '32px', fontSize: '0.7rem', fontWeight: '900' }}>
                        {user.name.charAt(0)}
                      </div>
                      {user.name}
                    </div>
                  </td>
                  <td className="text-secondary">{user.email}</td>
                  <td><span className="badge bg-dark border border-secondary text-light fw-normal">{user.bike}</span></td>
                  <td className="text-secondary">{user.joined}</td>
                  <td>
                    <span className={`badge px-2 py-1 rounded-pill ${
                      user.status === 'Active' ? 'bg-success-subtle text-success border border-success' :
                      user.status === 'Pending' ? 'bg-warning-subtle text-warning border border-warning' :
                      'bg-danger-subtle text-danger border border-danger'
                    }`} style={{ fontSize: '0.65rem' }}>
                      {user.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="text-end px-4">
                    <div className="dropdown">
                      <button className="btn btn-link text-secondary p-0" data-bs-toggle="dropdown">
                        <i className="bi bi-three-dots-vertical"></i>
                      </button>
                      <ul className="dropdown-menu dropdown-menu-dark dropdown-menu-end border-secondary shadow">
                        <li><a className="dropdown-item small" href="#edit"><i className="bi bi-pencil me-2"></i> Edit Profile</a></li>
                        <li><a className="dropdown-item small" href="#orders"><i className="bi bi-cart me-2"></i> View Orders</a></li>
                        <li><hr className="dropdown-divider border-secondary" /></li>
                        <li><a className="dropdown-item small text-danger" href="#ban"><i className="bi bi-slash-circle me-2"></i> Ban User</a></li>
                      </ul>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default UsersView;