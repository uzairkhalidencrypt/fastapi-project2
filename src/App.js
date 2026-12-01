import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';

// Import your modular pages
import Login from './pages/Login';
import Cart from './pages/Cart';
import ProductCatalog from './pages/ProductCatalog';
import OrderHistory from './pages/OrderHistory';

function App() {
  // --- MASTER STATE HOOKS ---
  const [cartItems, setCartItems] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [memos, setMemos] = useState([]);

  // --- AUTOMATED INITIAL SESSION SYNC CONTROLLER ---
  useEffect(() => {
    const activeToken = localStorage.getItem("user_session_token");
    if (activeToken) {
      setIsAuthenticated(true);
      fetchMemos();
    }

    const savedCart = localStorage.getItem('e-commerce_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error("Cart storage tracking error:", e);
      }
    }
    //Proactive Refresh Controller Hook
    const executeSilentRefresh = async () => {
      const storedRefreshKey = localStorage.getItem("user_refresh_token")
      if (!storedRefreshKey) return;
      try {
        const response = await fetch("http://localhost:8000/auth/refresh", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ refresh_token: storedRefreshKey })
        });
        if (response.ok) {
          const data = await response.json();
          //update the session token in persistent memory silently
          localStorage.setItem("user_session_token", data.access_token);
          console.log("[Background Timer] Token successfully renewed:", new Date().toLocaleTimeString());
        } else {
          console.warn("[Background Timer] Session expired. Clearing logs.");
          handleLogout();
        }
      } catch (err) {
        console.error('background token cycle network disconnect:', err);
      }
    };
    // Spin up a continuous routine check to trigger every 18 minutes (18 * 60 * 1000 ms)
    const refreshIntervalLoop = setInterval(() => {
      if (localStorage.getItem("user_session_token")) {
        executeSilentRefresh();
      }
    }, 18 * 60 * 1000);
    // CLEANUP STAGE: Kill interval process automatically if user closes window/logs out
    return () => clearInterval(refreshIntervalLoop);

  }, []);

  // Sync cart entries down to persistent local storage memory parameters automatically on updates
  useEffect(() => {
    localStorage.setItem('e-commerce_cart', JSON.stringify(cartItems));
    console.log("Current App.js Cart Items Track State:", cartItems);
  }, [cartItems]);

  const fetchMemos = async () => {
    const token = localStorage.getItem("user_session_token");
    if (!token) return;
    try {
      const response = await fetch("http://localhost:8000/auth/memos", {
        method: "GET",
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setMemos(data);
      }
    } catch (err) {
      console.error("Memos background synchronization failure:", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user_session_token");
    setCartItems([]);
    setIsAuthenticated(false);
    setStatusMessage("Logged out successfully.");
    window.location.href = '/login';
  };

  return (
    <div style={{ fontFamily: 'sans-serif', background: '#f9fafb', minHeight: '100vh' }}>

      {/*  GLOBAL NAVBAR (Now safely running in correct router tree stream context) */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 40px', background: '#111827', color: 'white', alignItems: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h2 style={{ margin: 0, fontSize: '20px', letterSpacing: '0.5px' }}>🛍️ Full-Stack E-Com</h2>

        <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
          {isAuthenticated ? (
            <>
              <Link to="/" style={{ color: '#f3f4f6', textDecoration: 'none', fontWeight: 'bold', fontSize: '15px' }}>Storefront Catalogue</Link>
              <Link to="/orders" style={{ color: '#f3f4f6', textDecoration: 'none', fontWeight: 'bold', fontSize: '15px' }}>📜 Order History</Link>
              <Link to="/cart" style={{ color: '#f3f4f6', textDecoration: 'none', fontWeight: 'bold', fontSize: '15px', background: '#1f2937', padding: '8px 14px', borderRadius: '6px' }}>
                🛒 Cart Basket ({cartItems ? cartItems.length : 0})
              </Link>
              <button
                onClick={handleLogout}
                style={{ background: '#ef4444', color: 'white', border: 'none', padding: '8px 14px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                Sign Out
              </button>
            </>
          ) : (
            <Link to="/login" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Authentication Gate</Link>
          )}
        </div>
      </nav>

      {statusMessage && (
        <div style={{ maxWidth: '1000px', margin: '20px auto 0 auto', padding: '0 20px' }}>
          <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', color: '#1e40af', padding: '12px', borderRadius: '6px', textAlign: 'center', fontWeight: 'bold' }}>
            🔔 System Alert: {statusMessage}
          </div>
        </div>
      )}

      {/*  MULTI-PAGE VIEWPORT ROUTING ENGINE CONTAINER SWITCH */}
      <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '0 20px' }}>
        <Routes>
          <Route
            path="/login"
            element={!isAuthenticated ? (
              <Login
                setIsAuthenticated={setIsAuthenticated}
                fetchMemos={fetchMemos}
                setStatusMessage={setStatusMessage}
                statusMessage={statusMessage}
              />
            ) : (
              <Navigate to="/" />
            )}
          />

          <Route
            path="/"
            element={isAuthenticated ? (
              <ProductCatalog
                cartItems={cartItems}
                setCartItems={setCartItems}
                setStatusMessage={setStatusMessage}
              />
            ) : (
              <Navigate to="/login" />
            )}
          />

          <Route
            path="/cart"
            element={isAuthenticated ? (
              <Cart
                cartItems={cartItems}
                setCartItems={setCartItems}
              />
            ) : (
              <Navigate to="/login" />
            )}
          />

          {/*  NEW: SECURED PAST INVOICES HISTORY VIEW GATING PATHWAY */}
          <Route
            path="/orders"
            element={isAuthenticated ? (
              <OrderHistory />
            ) : (
              <Navigate to="/login" />
            )}
          />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>

    </div>
  );
}

export default App;
