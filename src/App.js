
import { useState } from "react";
import "./App.css";

function App() {
  const [screen, setScreen] = useState("home");

  const priceList = [
    { item: "Newspaper", price: "₹15/kg" },
    { item: "Carton Boxes", price: "₹10/kg" },
    { item: "Iron", price: "₹25/kg" },
    { item: "Copper", price: "₹450/kg" },
    { item: "Aluminium", price: "₹180/kg" },
  ];

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    scrap: "",
    quantity: "",
    time: "",
  });

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="App" style={{ padding: 20, fontFamily: 'Arial' }}>
      {screen === "home" && (
        <div style={{ textAlign: "center" }}>
          <img src="/logo.png" alt="logo" style={{ width: 80, marginBottom: 20 }} />
          <h1 style={{ color: "#2e7d32" }}>Shri Datta Enterprise</h1>
          <p>We buy all types of scrap – Newspaper, Boxes, Metals</p>
          <div style={{ marginTop: 30 }}>
            <button onClick={() => setScreen("price")} style={{ display: "block", margin: "10px auto", padding: 10, width: "80%" }}>📋 Price List</button>
            <button onClick={() => setScreen("pickup")} style={{ display: "block", margin: "10px auto", padding: 10, width: "80%" }}>🚚 Pickup Request</button>
            <a href="https://wa.me/918453981263" target="_blank" rel="noreferrer">
              <button style={{ display: "block", margin: "10px auto", padding: 10, width: "80%", backgroundColor: "#25D366", color: "white" }}>💬 WhatsApp Contact</button>
            </a>
          </div>
        </div>
      )}

      {screen === "price" && (
        <div style={{ maxWidth: 400, margin: "auto" }}>
          <h2 style={{ color: "#2e7d32" }}>📋 Scrap Price List</h2>
          <ul>
            {priceList.map((p, i) => (
              <li key={i} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0" }}>
                <span>{p.item}</span>
                <strong>{p.price}</strong>
              </li>
            ))}
          </ul>
          <button onClick={() => setScreen("home")} style={{ marginTop: 20 }}>⬅ Back</button>
        </div>
      )}

      {screen === "pickup" && (
        <div style={{ maxWidth: 400, margin: "auto" }}>
          <h2 style={{ color: "#2e7d32" }}>🚚 Pickup Request</h2>
          {Object.keys(form).map((key, i) => (
            <input
              key={i}
              type="text"
              name={key}
              value={form[key]}
              onChange={handleFormChange}
              placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
              style={{ display: "block", width: "100%", padding: 8, margin: "8px 0" }}
            />
          ))}
          <button style={{ marginTop: 10, padding: 10, width: "100%", backgroundColor: "#2e7d32", color: "white" }}>Submit Request</button>
          <button onClick={() => setScreen("home")} style={{ marginTop: 10 }}>⬅ Back</button>
        </div>
      )}
    </div>
  );
}

export default App;
