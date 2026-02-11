import { Link, useNavigate } from "react-router-dom";
import "./cssOfComponents/compo.css";

function Sidebar() {
  const navigate = useNavigate();
   
  const logout = () => {
  localStorage.removeItem("admin");
  navigate("/auth", { replace: true });
};

  return (
    <aside className="sidebar">

      <nav>
        <ul className="menu">
          <li>
            <Link to="/dashboard" className="menu-link">Dashboard</Link>
          </li>
          <li>
            <Link to="/product" className="menu-link">Products</Link>
          </li>
        </ul>
      </nav>

      <button className="logout-btn" onClick={logout}>Logout</button>
    </aside>
  );
}

export default Sidebar;
