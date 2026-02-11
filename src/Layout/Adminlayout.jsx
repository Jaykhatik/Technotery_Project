import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

function AdminLayout() {
  return (
    <div>
      <Header />

      <div style={styles.main}>
        <Sidebar />

        <div style={styles.content}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

const styles = {
  main: {
    display: "flex"
  },
  content: {
    flex: 1,
    padding: "20px",
    margin:"0",
  }
};

export default AdminLayout;
