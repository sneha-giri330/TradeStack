import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg border-bottom p-0"
      style={{ backgroundColor: "#FFFF" }}
    >
      <div className="container-fluid" style={{marginLeft:"4rem"}}>
        <Link className="navbar-brand" to="/">
          <img
            src="media/images/logo.png"
            alt="logo"
            style={{ width: "25%" }}
          />
        </Link>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0" style={{marginRight:"5rem"}}>
                <li className="nav-item">
                <Link className="nav-link active p-3 text-muted" style={{fontSize: "16px"}} aria-current="page" to="/signup">
                    SignUp
                </Link>
                </li>
                <li className="nav-item ">
                <Link className="nav-link active p-3 text-muted" style={{fontSize: "16px"}} to="/about">
                    About
                </Link>
                </li>
                <li className="nav-item">
                <Link className="nav-link active p-3 text-muted" style={{fontSize: "16px"}} to="/product">
                    Products
                </Link>
                </li>
                <li className="nav-item">
                <Link className="nav-link active p-3 text-muted" style={{fontSize: "16px"}} to="/pricing">
                    Pricing
                </Link>
                </li>
                <li className="nav-item">
                <Link className="nav-link active  p-3 text-muted" style={{fontSize: "16px"}} to="/support">
                    Support
                </Link>
                </li>
                <li className="nav-item">
                <Link className="nav-link active pt-3" to="#">
                    <i class="fa-solid fa-bars"></i>
                </Link>
                </li>
          </ul>
          <form className="d-flex"></form>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
