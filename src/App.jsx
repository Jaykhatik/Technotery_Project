import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminLayout from "./Layout/Adminlayout";
import Dashboard from "./pages/Dasboard";
import Products from "./pages/Products";
import Auth from "./authentication/auth";
import PublicRoute from "./Route/PublicRoute";
import ProtectedRoute from "./Route/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth" element={<PublicRoute><Auth/></PublicRoute>}/>
        <Route path="/" element={< ProtectedRoute><AdminLayout/></ProtectedRoute>}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard/>}/>
          <Route path="product" element={<Products/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
