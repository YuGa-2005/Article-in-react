import React from "react";
import "../component/css/footer.css";

function Footer() {
  return (
    <footer className="footer" id="footer">
      <p>© {new Date().getFullYear()} 2025 Wanderlust Chronicles. All rights reserved. Made with ❤️ for fellow travelers.</p>
    </footer>
  );
}

export default Footer;
