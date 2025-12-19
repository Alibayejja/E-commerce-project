import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <div className="footer__logo">E-COMMERCE</div>
          <p className="footer__text">
            Simple shop UI (Navbar + Hero + Products).
          </p>
        </div>

        <div className="footer__col">
          <h4>Pages</h4>
          <a href="/">Home</a>
          <a href="/wishlist">WishList</a>
        </div>

        <div className="footer__col">
          <h4>Contact</h4>
          <a href="mailto:contact@shop.com">alibayejja604@gmail.com</a>
          <span>Morocco</span>
        </div>
      </div>

      <div className="footer__bottom">
        © {new Date().getFullYear()} My Shop. All rights reserved.
      </div>
    </footer>
  );
}
