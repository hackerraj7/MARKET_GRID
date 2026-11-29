import React from 'react';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div style={{ minHeight: '100vh', background: '#0f172a', color: '#f8fafc' }}>
          <header style={{ padding: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            <h2>MarketGrid Commerce</h2>
          </header>
          <main style={{ padding: '30px' }}>
            <p>Welcome to MarketGrid multi-tenant commerce frontend.</p>
          </main>
        </div>
      </CartProvider>
    </AuthProvider>
  );
}
