import { useState } from "react";
import "./App.css";

const foodItems = [
  {
    id: 1,
    name: "Chicken Biryani",
    price: 199,
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Pizza",
    price: 249,
    image:
      "https://images.unsplash.com/photo-1594007654729-407eedc4be65?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Burger",
    price: 149,
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Dosa",
    price: 99,
    image:
      "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 5,
    name: "Ice Cream",
    price: 120,
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 6,
    name: "Gulab Jamun",
    price: 80,
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=800&auto=format&fit=crop"
  }
];

function App() {
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const placeOrder = () => {
    if (cart.length === 0) return;
    setOrders([...orders, cart]);
    setCart([]);
  };

  const getTotal = () => {
    return cart.reduce((sum, item) => sum + item.price, 0);
  };

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial",
        background: "#0f172a",
        minHeight: "100vh",
        color: "white"
      }}
    >
      <h1 style={{ color: "orange", fontSize: "40px", textAlign: "center" }}>
        🍔 Food Delivery App
      </h1>

      {/* FOOD GRID */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          justifyContent: "center",
          marginTop: "30px"
        }}
      >
        {foodItems.map((food) => (
          <div
            key={food.id}
            style={{
              width: "220px",
              background: "#ffffff",
              color: "black",
              borderRadius: "15px",
              padding: "10px",
              boxShadow: "0 6px 15px rgba(0,0,0,0.3)"
            }}
          >
            <img
              src={food.image}
              alt={food.name}
              onError={(e) => {
                e.target.src =
                  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800";
              }}
              style={{
                width: "100%",
                height: "150px",
                objectFit: "cover",
                borderRadius: "10px"
              }}
            />

            <h3>{food.name}</h3>
            <p style={{ fontWeight: "bold" }}>₹{food.price}</p>

            <button
              onClick={() => addToCart(food)}
              style={{
                background: "orange",
                color: "white",
                border: "none",
                padding: "8px",
                width: "100%",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* CART */}
      <div style={{ marginTop: "40px" }}>
        <h2>🛒 Cart</h2>

        {cart.length === 0 ? (
          <p>No items in cart</p>
        ) : (
          <>
            {cart.map((item, index) => (
              <p key={index}>
                {item.name} - ₹{item.price}
              </p>
            ))}

            <h3>Total: ₹{getTotal()}</h3>

            <button
              onClick={placeOrder}
              style={{
                background: "green",
                color: "white",
                padding: "10px",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Place Order
            </button>
          </>
        )}
      </div>

      {/* ORDER HISTORY */}
      <div style={{ marginTop: "40px" }}>
        <h2>📦 Order History</h2>

        {orders.length === 0 ? (
          <p>No orders yet</p>
        ) : (
          orders.map((order, i) => (
            <div
              key={i}
              style={{
                background: "#1e293b",
                padding: "10px",
                marginBottom: "10px",
                borderRadius: "10px"
              }}
            >
              <h4>Order {i + 1}</h4>
              {order.map((item, j) => (
                <p key={j}>
                  {item.name} - ₹{item.price}
                </p>
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;