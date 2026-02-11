import { useEffect, useState } from "react";
import axios from "axios";
import "./cssOfPages/pages.css";

const API_URL = "https://dummyjson.com/products";
const ITEMS_PER_PAGE = 10;

function Products() {
  const [products, setProducts] = useState([]);// stores all products
  const [search, setSearch] = useState(""); // search input
  const [currentPage, setCurrentPage] = useState(1);// for pagination

  const [showModal, setShowModal] = useState(false);// show/hide modal
  const [isEdit, setIsEdit] = useState(false);// editing mode
  const [currentId, setCurrentId] = useState(null);// stores id of editing product

  const [formData, setFormData] = useState({ // form inputs for add/edit
    title: "",
    price: "",
    category: "",
    stock: "",
    specifications: []
  });

  // FETCH PRODUCTS
  const fetchProducts = async () => {
    try {
      const res = await axios.get(API_URL);
      setProducts(
        res.data.products.map((p) => ({
          ...p,
          specifications: p.specifications || []
        }))
      );
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // HANDLE SPECS
  const addSpecification = () => {
    setFormData({
      ...formData,
      specifications: [...formData.specifications, { key: "", value: "" }]
    });
  };

  const updateSpecification = (index, field, value) => {
    const updated = [...formData.specifications];
    updated[index][field] = value;
    setFormData({ ...formData, specifications: updated });
  };

  const removeSpecification = (index) => {
    const updated = formData.specifications.filter((_, i) => i !== index);
    setFormData({ ...formData, specifications: updated });
  };

  // ADD PRODUCT
  const handleAdd = (e) => {
    e.preventDefault();
    const newProduct = {
      ...formData,
      id: Date.now(),
      price: Number(formData.price),
      stock: Number(formData.stock)
    };
    setProducts([newProduct, ...products]);
    closeModal();
  };

  // EDIT PRODUCT
  const handleEdit = (product) => {
    setIsEdit(true);
    setCurrentId(product.id);
    setFormData({
      ...product,
      specifications: product.specifications || []
    });
    setShowModal(true);
  };

  // UPDATE PRODUCT
  const handleUpdate = (e) => {
    e.preventDefault();
    const updatedProducts = products.map((p) =>
      p.id === currentId
        ? {
          ...formData,
          price: Number(formData.price),
          stock: Number(formData.stock),
          specifications: formData.specifications
        }
        : p
    );

    setProducts(updatedProducts);
    closeModal();
  };

  // DELETE PRODUCT
  const handleDelete = (id) => {
    if (window.confirm("Are you sure?")) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  // CLOSE MODAL
  const closeModal = () => {
    setShowModal(false);
    setIsEdit(false);
    setCurrentId(null);
    setFormData({
      title: "",
      price: "",
      category: "",
      stock: "",
      specifications: []     // <<< RESET
    });
  };

  // SEARCH LOGIC
  const filteredProducts = products.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase())
  );

  // PAGINATION LOGIC
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  return (
    <div className="products-page">
      {/* HEADER */}
      <div className="page-header">
        <h2>Products List</h2>
        <button
          className="add-btn"
          onClick={() => {
            setShowModal(true);
            setIsEdit(false);
          }}
        >
          + Add Product
        </button>
      </div>

      {/* SEARCH BAR */}
      <input
        type="text"
        placeholder="Search by title or category..."
        className="search-input"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
      />

      {/* PRODUCT TABLE */}
      <table className="users-table">
        <thead>
          <tr>
            <th>Sr No</th>
            <th>Image</th>
            <th>Title</th>
            <th>Price (₹)</th>
            <th>Category</th>
            <th>Stock</th>
            <th>Specifications</th> {/* <<< NEW */}
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {paginatedProducts.map((product, index) => (
            <tr key={product.id}>
              <td>{startIndex + index + 1}</td>
              <td>
                <img
                  src={product.thumbnail} // use thumbnail
                  alt={product.title}
                  style={{ width: "60px", borderRadius: "6px" }}
                />
              </td>
              <td>{product.title}</td>
              <td>{product.price}</td>
              <td>{product.category}</td>
              <td>{product.stock || 0}</td>

              {/* SHOW SPECIFICATIONS */}
              <td>
                {product.specifications?.length > 0
                  ? product.specifications
                    .map((s) => `${s.key}: ${s.value}`)
                    .join(", ")
                  : "—"}
              </td>

              <td>
                <button className="edit-btn" onClick={() => handleEdit(product)}>
                  Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(product.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* PAGINATION */}
      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            className={currentPage === i + 1 ? "active" : ""}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>{isEdit ? "Update Product" : "Add Product"}</h3>

            <form onSubmit={isEdit ? handleUpdate : handleAdd}>
              <input
                type="text"
                name="title"
                placeholder="Product Title"
                value={formData.title}
                onChange={handleChange}
                required
              />

              <input
                type="number"
                name="price"
                placeholder="Price"
                value={formData.price}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="category"
                placeholder="Category"
                value={formData.category}
                onChange={handleChange}
                required
              />

              <input
                type="number"
                name="stock"
                placeholder="Stock"
                value={formData.stock}
                onChange={handleChange}
                required
              />

              {/* SPECIFICATIONS SECTION */}
              <h4>Specifications</h4>

              {formData.specifications.map((spec, idx) => (
                <div className="spec-row" key={idx}>
                  <input
                    type="text"
                    placeholder="Key (e.g., RAM)"
                    value={spec.key}
                    onChange={(e) =>
                      updateSpecification(idx, "key", e.target.value)
                    }
                  />

                  <input
                    type="text"
                    placeholder="Value (e.g., 16GB)"
                    value={spec.value}
                    onChange={(e) =>
                      updateSpecification(idx, "value", e.target.value)
                    }
                  />

                  <button
                    type="button"
                    onClick={() => removeSpecification(idx)}
                  >
                    Remove
                  </button>
                </div>
              ))}

              <button type="button" onClick={addSpecification}>
                + Add Specification
              </button>

              {/* ACTION BUTTONS */}
              <div className="modal-actions">
                <button type="submit" className="save-btn">
                  {isEdit ? "Update" : "Save"}
                </button>
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Products;
