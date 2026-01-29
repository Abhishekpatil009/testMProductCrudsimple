import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    image: "",
  });

  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:5000/products");
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleEdit(product) {
    setForm({
      name: product.name,
      price: product.price,
      category: product.category,
      stock: product.stock,
      image: product.image,
    });
    setEditId(product.id);
  }

  async function handleDelete(id) {
    await axios.delete(`http://localhost:5000/products/${id}`);
    fetchProducts();
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (editId) {
      await axios.put(`http://localhost:5000/products/${editId}`, form);
      setEditId(null);
    } else {
      await axios.post("http://localhost:5000/products", form);
    }

    setForm({ name: "", price: "", category: "", stock: "", image: "" });
    fetchProducts();
  }

  return (
    <div style={{ maxWidth: "1100px", margin: "40px auto", fontFamily: "Arial", color: "#222" }}>
      <h2>🛒 Product CRUD with Image URL</h2>

      {/* FORM */}
      <form 
        onSubmit={handleSubmit} 
        style={{ 
          display: "flex", 
          gap: "10px", 
          flexWrap: "wrap",
          marginBottom: "20px" 
        }}
      >
        <input name="name" placeholder="Product Name" value={form.name} onChange={handleChange} required />
        <input name="price" placeholder="Price" value={form.price} onChange={handleChange} required />
        <input name="category" placeholder="Category" value={form.category} onChange={handleChange} required />
        <input name="stock" placeholder="Stock" value={form.stock} onChange={handleChange} required />
        <input name="image" placeholder="Image URL" value={form.image} onChange={handleChange} required />

        <button type="submit">
          {editId ? "Update Product" : "Add Product"}
        </button>
      </form>

      <hr />

      {/* PRODUCT LIST */}
      <h3>📦 Product List</h3>

      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "20px",
        justifyContent: "flex-start"
      }}>
        {products.map((product) => (
          <div key={product.id} style={{
            width: "260px",
            borderRadius: "14px",
            overflow: "hidden",
            background: "#ffffff",
            boxShadow: "0 6px 14px rgba(0,0,0,0.12)",
            border: "1px solid #eee"
          }}>
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                height: "160px",
                objectFit: "cover"
              }}
            />

            <div style={{ padding: "12px", background: "#f9fafb" }}>
              <h4 style={{ margin: "6px 0", color: "#111" }}>{product.name}</h4>
              <p style={{ margin: "4px 0", fontWeight: "bold", color: "#2563eb" }}>
                ₹{product.price}
              </p>
              <p style={{ margin: "2px 0", color: "#555" }}>
                Category: {product.category}
              </p>
              <p style={{ margin: "2px 0", color: "#555" }}>
                Stock: {product.stock}
              </p>

              <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
                <button 
                  onClick={() => handleEdit(product)} 
                  style={{ flex: 1, background: "#facc15", border: "none", padding: "6px", borderRadius: "6px" }}
                >
                  Edit
                </button>

                <button 
                  onClick={() => handleDelete(product.id)} 
                  style={{ flex: 1, background: "#ef4444", color: "#fff", border: "none", padding: "6px", borderRadius: "6px" }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
