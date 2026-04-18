import { useNavigate } from "react-router-dom";

function Cart({ cart, setCart }) {
  const navigate = useNavigate();

  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "40px 20px",
        fontFamily: "Arial, sans-serif",
        background: "#f9f9f9",
      }}
    >
      <h1 style={{ color: "#2c3e50", marginBottom: "30px" }}>🛒 Your Cart</h1>

      {cart.length === 0 ? (
        <p style={{ fontSize: "18px", color: "#e74c3c" }}>
          Your cart is empty!
        </p>
      ) : (
        <>
          <div
            style={{
              width: "100%",
              maxWidth: "800px",
              display: "flex",
              flexDirection: "column",
              gap: "15px",
            }}
          >
            {cart.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "15px",
                  borderRadius: "10px",
                  backgroundColor: "#fff",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.02)";
                  e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.12)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.05)";
                }}
              >
                <div>
                  <strong style={{ fontSize: "18px", color: "#34495e" }}>
                    {item.name}
                  </strong>
                  <p style={{ margin: "5px 0", color: "#7f8c8d" }}>
                    Price: <span style={{ color: "#e67e22" }}>${item.price}</span>
                  </p>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <button
                    onClick={() => decreaseQty(item.id)}
                    style={buttonStyle("#e74c3c")}
                  >
                    -
                  </button>

                  <span style={{ fontSize: "16px", minWidth: "25px", textAlign: "center" }}>
                    {item.qty}
                  </span>

                  <button
                    onClick={() => increaseQty(item.id)}
                    style={buttonStyle("#2ecc71")}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>

          <h3 style={{ marginTop: "25px", color: "#34495e" }}>
            Total: <span style={{ color: "#e67e22" }}>${totalPrice.toFixed(2)}</span>
          </h3>

          <div style={{ marginTop: "30px", display: "flex", gap: "20px" }}>
            <button
              onClick={() => navigate("/checkout")}
              style={animatedButton("#3498db")}
            >
              Proceed to Checkout
            </button>

            <button
              onClick={() => navigate("/")}
              style={animatedButton("#95a5a6")}
            >
              Back to Home
            </button>
          </div>
        </>
      )}
    </div>
  );
}

// Button style helper
const buttonStyle = (bg) => ({
  padding: "5px 12px",
  borderRadius: "5px",
  border: "none",
  backgroundColor: bg,
  color: "#fff",
  cursor: "pointer",
  fontWeight: "bold",
  transition: "transform 0.2s, background-color 0.2s",
  hover: {
    transform: "scale(1.1)",
    backgroundColor: "#000",
  },
});

// Animated button helper
const animatedButton = (bg) => ({
  padding: "12px 25px",
  backgroundColor: bg,
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "16px",
  fontWeight: "bold",
  transition: "transform 0.2s, box-shadow 0.2s",
  hover: {
    transform: "scale(1.05)",
    boxShadow: "0 6px 15px rgba(0,0,0,0.2)",
  },
});

export default Cart;
