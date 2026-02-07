import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import AddProduct from "./AddProduct";
import PriceGraph from "../components/PriceGraph";
import "../App.css";

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const navigate = useNavigate();
  const { setIsLoggedIn } = useContext(AuthContext);

  // 🔐 FETCH USER-SPECIFIC PRODUCTS (JWT PROTECTED)
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/products", {
          headers: {
            Authorization: localStorage.getItem("token"),
          },
        });

        if (res.status === 401) {
          localStorage.removeItem("token");
          setIsLoggedIn(false);
          navigate("/login");
          return;
        }

        const data = await res.json();
        setProducts(data);
      } catch (error) {
        alert("Failed to load products");
      }
    };

    fetchProducts();
  }, [navigate, setIsLoggedIn]);

  // ➕ ADD PRODUCT
  const addProduct = async (product) => {
    await fetch("http://localhost:5000/api/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: localStorage.getItem("token"),
      },
      body: JSON.stringify(product),
    });

    // Reload products
    const res = await fetch("http://localhost:5000/api/products", {
      headers: {
        Authorization: localStorage.getItem("token"),
      },
    });

    const data = await res.json();
    setProducts(data);
  };

  // 🗑️ DELETE PRODUCT
  const deleteProduct = async (id) => {
    await fetch(`http://localhost:5000/api/products/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: localStorage.getItem("token"),
      },
    });

    setProducts(products.filter((p) => p._id !== id));
  };

  // 🚪 LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <div className="dashboard-page">
      {/* Top Actions */}
      <div className="top-actions">
        <button className="alert-btn" onClick={() => navigate("/alerts")}>
          Alerts
        </button>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>

      <h2 className="page-title">Tracked Products</h2>

      <div className="dashboard-card">
        <h3>Tracked Products</h3>
        {products.length === 0 ? (
          <p className="empty-text">No products added yet</p>
        ) : (
          <div className="products-list">
            {products.map((p) => (
              <div 
                key={p._id} 
                className="product-item"
                onClick={() => setSelectedProduct(p)}
              >
                <div className="product-info">
                  <div>
                    <strong>Product URL</strong>
                    <p className="product-url">{p.url || p.name}</p>
                  </div>
                  <div>
                    <strong>Threshold Price</strong>
                    <p>₹{p.target}</p>
                  </div>
                </div>
                <button
                  className="delete-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteProduct(p._id);
                  }}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}

        <h3 className="add-title">Add Product</h3>
        <AddProduct onAdd={addProduct} />

        {selectedProduct && (
          <div className="price-history-section">
            <h3>Price History</h3>
            <PriceGraph productId={selectedProduct._id} />
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
