// src/App.js
import React, { useState, useEffect } from "react";
import "./index.css";

export default function App() {
  const [tab, setTab] = useState("home");
  const [location, setLocation] = useState(null);
  const [docs, setDocs] = useState([]);

  useEffect(() => {
    // load saved docs if any
    try {
      const raw = localStorage.getItem("tb_docs");
      if (raw) setDocs(JSON.parse(raw));
    } catch (e) {}
  }, []);

  const sendSOS = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported in this browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setLocation(coords);
        // demo action: show coords in alert
        alert(
          `🚨 SOS sent!\nLatitude: ${coords.lat.toFixed(5)}\nLongitude: ${coords.lng.toFixed(5)}`
        );
      },
      (err) => {
        alert("Could not get location. Allow location permission and try again.");
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      const entry = { name: f.name, data: reader.result };
      const newDocs = [...docs, entry];
      setDocs(newDocs);
      localStorage.setItem("tb_docs", JSON.stringify(newDocs));
      alert(`${f.name} saved to Passport Vault (demo).`);
    };
    reader.readAsDataURL(f);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🌍 TRAVEL BUDDY</h1>
        <p className="tagline">Travel Safe, Explore Free</p>
      </header>

      <main className="content">
        {tab === "home" && (
          <div>
            <h2>Welcome, Explorer 👋</h2>
            <p>Your buddy for safe and fun travel experiences.</p>
            <div className="card">
              <h3>Quick Tips</h3>
              <ul>
                <li>Keep a digital copy of passport in Passport Vault tab.</li>
                <li>Share live location with a trusted contact while wandering.</li>
                <li>Choose well-lit routes at night.</li>
              </ul>
            </div>
          </div>
        )}

        {tab === "sos" && (
          <div>
            <h2>🚨 SOS Emergency</h2>
            <p>One tap to get your current location (demo).</p>
            <button className="sos-btn" onClick={sendSOS}>
              Send SOS (Get Location)
            </button>
            {location && (
              <p className="small">
                Last known — Lat: {location.lat.toFixed(5)}, Lng: {location.lng.toFixed(5)}
              </p>
            )}
          </div>
        )}

        {tab === "help" && (
          <div>
            <h2>🏥 Nearby Help</h2>
            <ul>
              <li>Apollo Hospital - 2 km</li>
              <li>City Pharmacy - 500 m</li>
              <li>Local Community Head - 1.2 km</li>
            </ul>

            <div className="map-container">
              {/* Map embed that works without API key — generic search view */}
              <iframe
                title="map"
                width="100%"
                height="250"
                style={{ border: 0 }}
                loading="lazy"
                src="https://maps.google.com/maps?q=hospital&t=&z=13&ie=UTF8&iwloc=&output=embed"
              ></iframe>
            </div>
          </div>
        )}

        {tab === "food" && (
          <div>
            <h2>🍲 Food Explorer</h2>
            <ul>
              <li>Saravana Bhavan - South Indian</li>
              <li>Barbeque Nation - Buffet</li>
              <li>Street Food Corner - Local favorites</li>
            </ul>
          </div>
        )}

        {tab === "culture" && (
          <div>
            <h2>🌏 Culture & Explore</h2>
            <p>✨ Learn greetings, customs, and safe travel tips.</p>
            <ul>
              <li>“Vanakkam” – Hello in Tamil</li>
              <li>Respect local traditions at temples</li>
              <li>Prefer crowded/well-lit areas at night</li>
            </ul>
          </div>
        )}

        {tab === "passport" && (
          <div>
            <h2>🛂 Passport Vault</h2>
            <p>Upload soft copy of passport/ID (demo). Files are stored locally on your browser.</p>
            <input type="file" onChange={handleFile} />
            <div style={{ marginTop: 12 }}>
              {docs.length === 0 ? (
                <p className="small">No documents uploaded yet.</p>
              ) : (
                docs.map((d, i) => (
                  <div key={i} className="doc">
                    <strong>{d.name}</strong>
                    <div className="small">Saved in browser storage (demo)</div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </main>

      <nav className="navbar">
        <button onClick={() => setTab("home")}>Home</button>
        <button onClick={() => setTab("sos")}>SOS</button>
        <button onClick={() => setTab("help")}>Help</button>
        <button onClick={() => setTab("food")}>Food</button>
        <button onClick={() => setTab("culture")}>Culture</button>
        <button onClick={() => setTab("passport")}>Passport</button>
      </nav>
    </div>
  );
}
