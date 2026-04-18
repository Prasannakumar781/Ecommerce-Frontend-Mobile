// src/pages/Checkout.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Checkout({ cart }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
    country: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    // Navigate to Payment page with cart and formData
    navigate("/payment", { state: { cart, formData } });
  };

  const totalPrice = cart.reduce((total, item) => total + item.price * item.qty, 0);

  return (
    <div style={{ padding: "30px", fontFamily: "Arial, sans-serif", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center", color: "#2c3e50" }}>Checkout</h1>

      {cart.length === 0 ? (
        <p style={{ textAlign: "center", fontSize: "18px", color: "#e74c3c" }}>
          Your cart is empty. Add some products before checkout.
        </p>
      ) : (
        <>
          <h2 style={{ color: "#34495e" }}>Order Summary</h2>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {cart.map((item) => (
              <li
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  margin: "10px 0",
                  padding: "10px",
                  borderRadius: "8px",
                  backgroundColor: "#f1f2f6",
                }}
              >
                <img
                  src={item.image} // make sure your product objects have `image` field
                  alt={item.name}
                  style={{ width: "50px", height: "50px", objectFit: "cover", borderRadius: "5px" }}
                />
                <span>{item.name} x {item.qty}</span>
                <span style={{ color: "#e67e22" }}>${(item.price * item.qty).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <h3 style={{ textAlign: "right", color: "#34495e" }}>
            Total: <span style={{ color: "#e67e22" }}>${totalPrice.toFixed(2)}</span>
          </h3>

          <h2 style={{ color: "#34495e", marginTop: "30px" }}>Shipping Information</h2>
          <form onSubmit={handleSubmit} style={{ maxWidth: "400px", margin: "auto" }}>
            {["name", "email", "address", "city", "zip", "country"].map((field) => (
              <div key={field} style={{ marginBottom: "12px" }}>
                <label style={{ display: "block", marginBottom: "5px" }}>{field.charAt(0).toUpperCase() + field.slice(1)}:</label>
                <input
                  type={field === "email" ? "email" : "text"}
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  required
                  style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
                />
              </div>
            ))}

            <button
              type="submit"
              style={{
                marginTop: "20px",
                width: "100%",
                padding: "10px",
                backgroundColor: "#3498db",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "16px",
              }}
            >
              Proceed to Payment
            </button>
          </form>
        </>
      )}
    </div>
  );
}

export default Checkout;

