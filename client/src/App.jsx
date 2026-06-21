import React, { useEffect, useState } from 'react';

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => setProducts(Array.isArray(data) ? data : []))
      .catch(() => setProducts([]));
  }, []);

  const addToCart = (product) => setCart([...cart, product]);

  return (
    <div style={{fontFamily:'Arial', padding:'20px'}}>
      <h1>MERN E-Commerce Store</h1>
      <p>Week 4 Capstone Project</p>

      <h2>Products</h2>
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px,1fr))', gap:'16px'}}>
        {products.map((p) => (
          <div key={p._id} style={{border:'1px solid #ddd', borderRadius:'8px', padding:'12px'}}>
            <img src={p.image} alt={p.name} style={{width:'100%', height:'150px', objectFit:'cover'}} />
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <strong>₹{p.price}</strong><br /><br />
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>

      <h2 style={{marginTop:'30px'}}>Cart ({cart.length})</h2>
      <ul>
        {cart.map((item, idx) => <li key={idx}>{item.name} - ₹{item.price}</li>)}
      </ul>
    </div>
  );
}
