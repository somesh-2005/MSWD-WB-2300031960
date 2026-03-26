// Experiment 11 - PostLab: Shopping Cart with POST
import React from 'react' 
import { useState, useEffect } from 'react';

const PRODUCTS = [
  { id: 1, name: 'Laptop', price: 999 },
  { id: 2, name: 'Mouse', price: 25 },
  { id: 3, name: 'Keyboard', price: 75 },
  { id: 4, name: 'Monitor', price: 350 },
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [customer, setCustomer] = useState('');
  const [address, setAddress] = useState('');
  const [orders, setOrders] = useState([]);
  const [msg, setMsg] = useState('');

  const loadOrders = () => fetch('http://localhost:5000/api/orders').then(r => r.json()).then(setOrders);
  useEffect(() => { loadOrders(); }, []);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const placeOrder = () => {
    fetch('http://localhost:5000/api/orders', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ customerName: customer, address, items: cart })
    }).then(r => r.json()).then(d => {
      if (d.error) { setMsg('❌ ' + d.error); return; }
      setMsg(`✅ Order placed! ID: ${d.order.orderId}`);
      setCart([]); loadOrders();
    });
  };

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Experiment 11 - PostLab: Order System</h1>
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
        {PRODUCTS.map(p => (
          <button key={p.id} onClick={() => addToCart(p)} style={{ padding: '8px', cursor: 'pointer' }}>
            {p.name}<br />${p.price}
          </button>
        ))}
      </div>
      <h3>Cart ({cart.length} items) - Total: ${total}</h3>
      {cart.map(i => <div key={i.id}>{i.name} x{i.qty} = ${i.price * i.qty}</div>)}
      <br />
      <input placeholder="Customer Name" value={customer} onChange={e => setCustomer(e.target.value)} style={{ marginRight: '8px' }} />
      <input placeholder="Address" value={address} onChange={e => setAddress(e.target.value)} />
      <button onClick={placeOrder} style={{ marginLeft: '8px', background: 'green', color: 'white', padding: '6px 16px' }}>Place Order</button>
      {msg && <p>{msg}</p>}
      <h3>Orders ({orders.length})</h3>
      {orders.map(o => (
        <div key={o.orderId} style={{ border: '1px solid #ddd', borderRadius: '6px', padding: '0.75rem', marginBottom: '0.5rem' }}>
          <strong>{o.orderId}</strong> | {o.customerName} | 💰 ${o.total} | {o.status}
        </div>
      ))}
    </div>
  );
}
