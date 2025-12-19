import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/img/logo.png";

export default function Navbar({ cartCount }) {
  return (
    <header className="navbar">
      <Link to="/" className="navbar__logo">
        <img src={logo} alt="Logo" />
      </Link>

      <nav className="navbar__links">
        <Link to="/" className="navbar__link">Home</Link>
        <Link to="/wishlist" className="navbar__link">WishList</Link>

        {/* السلة كتديك لصفحة /cart */}
        <Link to="/cart" className="navbar__cart">
          🛒
          <span className="navbar__badge">{cartCount}</span>
        </Link>
      </nav>
    </header>
  );
}
