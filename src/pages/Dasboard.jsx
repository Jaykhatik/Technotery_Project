import { useEffect, useState } from "react";
import axios from "axios";
import "./cssOfPages/pages.css";

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [categoryData, setCategoryData] = useState({});

  // Fetch products
  const fetchProducts = async () => {
    try {
      const res = await axios.get("https://dummyjson.com/products?limit=0");
      // DummyJSON returns { products: [...], total, skip, limit }
      const allProducts = res.data.products;
      setProducts(allProducts);
      groupByCategory(allProducts);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  // Group products by category
  const groupByCategory = (data) => {
    const grouped = data.reduce((acc, product) => {
      const cat = product.category;
      acc[cat] = (acc[cat] || 0) + 1;
      return acc;
    }, {});
    setCategoryData(grouped);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="dashboard">
      <h2 className="dashboard-title">Dashboard Overview</h2>

      {/* TOTAL PRODUCTS CARD */}
      <div className="dashboard-summary">
        <div className="summary-card">
          <h3>Total Products</h3>
          <p>{products.length}</p>
        </div>
      </div>

      {/* CATEGORY CARDS */}
      <div className="dashboard-cards">
        {Object.keys(categoryData).map((cat) => (
          <div className="dashboard-card" key={cat}>
            <div className="card-top">
              <h4>{cat}</h4>
            </div>
            <div className="card-body">
              <p>{categoryData[cat]}</p>
              <span>Products</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
