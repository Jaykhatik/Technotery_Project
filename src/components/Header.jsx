import { useEffect, useState } from "react";
import "./cssOfComponents/compo.css";

function Header() {
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    const storedAdmin = localStorage.getItem("admin");
    if (storedAdmin) {
      setAdmin(JSON.parse(storedAdmin));
    }
  }, [location.pathname]);

  return (
    <header className="header headingText">
      {/* Left */}
      <div className="header-left">
        <img src="imgs/download.png" alt="Logo" className="logo" />
        <h2 className="app-name">Admin Panel</h2>
      </div>

      

      {/* Right */}
      {admin && (
        <div className="header-right">
          <img
            src="imgs/download.jpg"
            alt="Admin"
            className="admin-avatar"
          />
          <div className="admin-info">
            <span className="admin-name">
              {admin.name || "Admin"}
            </span>
            <span className="admin-email">{admin.email}</span>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
