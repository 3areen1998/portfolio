import './Navbar.css';
// Import your logo image here. Adjust the path to match where your image is saved.
import logo from "../../assets/logog.png";
function Navbar() {
    return (
        <nav className="navbar">
            <div className="nav-brand">
            </div>

            <div className="nav-menu">
                <img src={logo} alt="Areen Media Serv Logo" className="nav-logo" />
                <a href='#' className="nav-link">Home</a>
                <a href='#' className="nav-link">About us</a>
                <a href='#' className="nav-link">Services</a>
                <a href='#' className="nav-link">Contact us</a>
                <a href='#' className="nav-link">sign in</a>
            </div>
        </nav>
    );
}

export default Navbar;