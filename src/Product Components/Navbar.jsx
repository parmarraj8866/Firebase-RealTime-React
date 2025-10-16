import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-light shadow-sm px-4 py-2">
      <div className="container-fluid">
        <NavLink className="navbar-brand fw-bold text-dark fs-3" to="/">
          MyProduct
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink
                to="/"
                className="nav-link px-3 fs-5 text-primary fw-semibold"
              >
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/form"
                className="nav-link px-3 fs-5 text-primary fw-semibold"
              >
                Add Product
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
