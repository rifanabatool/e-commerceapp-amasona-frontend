import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import SignUp from './components/SignUp';
import Login from './components/Login';
import Home from './components/Home';
import Navbar from './components/Navbar';
import Men from './components/Men';
import Women from './components/Women';
import Kids from './components/Kids';
import Cosmetics from './components/Cosmetics';
import Cart from './components/Cart';
import Payment3 from './components/Payment3';
import Profile from './components/Profile';
import Logout from './components/Logout';
import Admin from './components/Admin';
import Add from './components/Add';
import Viewproduct from './components/Viewproduct';
import Delete from './components/Delete';

function App() {
  const [cartItems, setCartItems] = useState([]);

  // Add to Cart Handler
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === product.id);
      if (existing) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  // Increase/Decrease quantity
  const updateCartItemQuantity = (id, delta) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove from cart
  const removeFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/home" element={<Home addToCart={addToCart} />} />
        <Route path="/navbar" element={<Navbar />} />
        <Route path="/men" element={<Men  addToCart={addToCart} />} />
        <Route path="/women" element={<Women  addToCart={addToCart}/>} />
        <Route path="/kids" element={<Kids  addToCart={addToCart}/>} />
        <Route path="/cosmetics" element={<Cosmetics  addToCart={addToCart} />} />
        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              onIncrease={(id) => updateCartItemQuantity(id, 1)}
              onDecrease={(id) => updateCartItemQuantity(id, -1)}
              onRemove={removeFromCart}
            />
          }
        />
        <Route path="/delete" element={<Delete />} />
         <Route path="/view" element={<Viewproduct />} />
         <Route path="/add" element={<Add />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/payment" element={<Payment3 />} />
      </Routes>
    </Router>
  );
}

export default App;
