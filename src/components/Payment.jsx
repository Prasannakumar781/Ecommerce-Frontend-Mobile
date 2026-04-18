// src/components/Payment.jsx
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();
  const { cart, formData } = location.state || { cart: [], formData: {} };

  const [paymentData, setPaymentData] = useState({
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  });

  const totalPrice = cart.reduce((total, item) => total + item.price * item.qty, 0);

  const handleChange = (e) => {
    setPaymentData({ ...paymentData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert("Your cart is empty!");
      navigate("/");
      return;
    }

    alert(`Payment successful! Total paid: $${totalPrice.toFixed(2)}`);
    navigate("/"); // redirect to home
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial, sans-serif", minHeight: "100vh", maxWidth: "600px", margin: "auto" }}>
      <h1 style={{ textAlign: "center", color: "#2c3e50" }}>Payment</h1>

      {/* Shipping Summary */}
      {formData && (
        <div style={{ margin: "20px 0", padding: "15px", backgroundColor: "#f1f2f6", borderRadius: "8px" }}>
          <h3 style={{ marginBottom: "10px", color: "#34495e" }}>Shipping Information</h3>
          <p>{formData.name}, {formData.address}, {formData.city}, {formData.zip}, {formData.country}</p>
          <p>Email: {formData.email}</p>
        </div>
      )}

      {/* Cart Summary */}
      {cart.length > 0 && (
        <div style={{ marginBottom: "20px" }}>
          <h3 style={{ color: "#34495e" }}>Order Summary</h3>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {cart.map((item) => (
              <li key={item.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", margin: "8px 0", padding: "10px", borderRadius: "8px", backgroundColor: "#f9f9f9" }}>
                <img src={item.image} alt={item.name} style={{ width: "40px", height: "40px", objectFit: "cover", borderRadius: "5px", marginRight: "10px" }} />
                <span>{item.name} x {item.qty}</span>
                <span style={{ color: "#e67e22" }}>${(item.price * item.qty).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <h3 style={{ textAlign: "right", color: "#34495e" }}>Total: <span style={{ color: "#e67e22" }}>${totalPrice.toFixed(2)}</span></h3>
        </div>
      )}

      {/* Payment Form */}
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <div>
          <label>Card Number:</label>
          <input
            type="text"
            name="cardNumber"
            value={paymentData.cardNumber}
            onChange={handleChange}
            required
            placeholder="1234 5678 9012 3456"
            style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
          />
        </div>

        <div>
          <label>Name on Card:</label>
          <input
            type="text"
            name="cardName"
            value={paymentData.cardName}
            onChange={handleChange}
            required
            placeholder="John Doe"
            style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
          />
        </div>

<div style={{ display: "flex", gap: "20px" }}>
  <div style={{ flex: 1 }}>
    <label>Expiry Date:</label>
    <input
      type="text"
      name="expiry"
      value={paymentData.expiry}
      onChange={handleChange}
      required
      placeholder="MM / YY"   // added space for clarity
      style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
    />
  </div>

  <div style={{ flex: 1 }}>
    <label>CVV:</label>
    <input
      type="password"
      name="cvv"
      value={paymentData.cvv}
      onChange={handleChange}
      required
      placeholder="123"  // placeholder separate now
      style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
    />
  </div>
</div>


        <button
          type="submit"
          style={{
            marginTop: "20px",
            padding: "12px",
            backgroundColor: "#27ae60",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Pay Now
        </button>
      </form>
    </div>
  );
}

export default Payment;
