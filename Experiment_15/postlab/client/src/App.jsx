// Experiment 15 - PostLab: Shopping Cart with Context API
import React from 'react' 
import { createContext, useContext, useState, useEffect, useReducer } from 'react';

const CartContext = createContext();

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.find(i => i.id === action.item.id);
      if (existing) return state.map(i => i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i);
      return [...state, { ...action.item, qty: 1 }];
    }
    case 'REMOVE': return state.filter(i => i.id !== action.id);
    case 'CLEAR': return [];
    default: return state;
  }
}

function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  return <CartContext.Provider value={{ cart, dispatch, total }}>{children}</CartContext.Provider>;
}

function ProductList() {
  const [products, setProducts] = useState([]);
  const { dispatch } = useContext(CartContext);
  useEffect(() => { fetch('http://localhost:5000/api/products').then(r => r.json()).then(setProducts); }, []);
  return (
    <div>
      <h2>Products</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
        {products.map(p => (
          <div key={p.id} style={{ border: '1px solid #ddd', padding: '1rem', borderRadius: '8px', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem' }}>{p.emoji}</div>
            <h3>{p.name}</h3>
            <p>${p.price}</p>
            <button onClick={() => dispatch({ type: 'ADD', item: p })}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function Cart() {
  const { cart, dispatch, total } = useContext(CartContext);
  return (
    <div style={{ borderLeft: '2px solid #eee', paddingLeft: '1rem' }}>
      <h2>🛒 Cart ({cart.length})</h2>
      {cart.length === 0 ? <p>Cart is empty</p> : (
        <>
          {cart.map(i => (
            <div key={i.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>{i.emoji} {i.name} x{i.qty}</span>
              <span>${i.price * i.qty} <button onClick={() => dispatch({ type: 'REMOVE', id: i.id })} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>✕</button></span>
            </div>
          ))}
          <hr />
          <strong>Total: ${total}</strong>
          <br />
          <button onClick={() => dispatch({ type: 'CLEAR' })} style={{ marginTop: '0.5rem', color: 'red' }}>Clear Cart</button>
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
        <h1>Experiment 15 - PostLab: Context API Cart</h1>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          <ProductList />
          <Cart />
        </div>
      </div>
    </CartProvider>
  );
}
