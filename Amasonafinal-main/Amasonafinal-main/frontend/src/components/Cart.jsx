import React, { useEffect, useState } from 'react';
import {
  Box, Typography, Paper, Button, IconButton, Stack, Divider
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import Navbar from './Navbar';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  // Fetch cart items from backend
  useEffect(() => {
    axios.get('http://localhost:3004/cart')
      .then(res => setCartItems(res.data))
      .catch(err => console.error(err));
  }, []);

  // Increase quantity
  const onIncrease = (id) => {
    const updated = cartItems.map(item => 
      item._id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    setCartItems(updated);
  };

  // Decrease quantity
  const onDecrease = (id) => {
    const updated = cartItems.map(item => 
      item._id === id && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item
    );
    setCartItems(updated);
  };

  // Remove from cart (delete from backend too)
  const onRemove = (id) => {
    axios.delete(`http://localhost:3004/cart/delete/${id}`)
      .then(res => {
        alert(res.data.message);
        setCartItems(cartItems.filter(item => item._id !== id));
      })
      .catch(err => console.error(err));
  };

  const totalPrice = cartItems.reduce((acc, item) => acc + item.Price * (item.quantity || 1), 0);

  const handleCheckout = () => {
    navigate('/payment', { state: { total: totalPrice } });
  };

  if (cartItems.length === 0) {
    return (
      <Box p={4} textAlign="center">
        <Typography variant="h5" mb={2}>Your cart is empty</Typography>
        <Button
          variant="contained"
          onClick={() => navigate('/home')}
          sx={{
            backgroundColor: '#FFA500',
            color: '#fff',
            borderRadius: '30px',
            textTransform: 'none',
            fontWeight: 'bold',
            '&:hover': { backgroundColor: '#e69500' }
          }}
        >
          Continue Shopping
        </Button>
      </Box>
    );
  }

  return (
    <Box p={4} maxWidth={800} mx="auto">
      <Navbar /><br /><br />
      <Typography variant="h4" mb={3} fontWeight="bold">Shopping Cart</Typography>
      <Stack spacing={2}>
        {cartItems.map(item => (
          <Paper key={item._id} sx={{ p: 2 }}>
            <Stack direction="row" spacing={2}>
              <Box
                component="img"
                src={item.Image}
                alt={item.ProductName}
                sx={{ width: 120, height: 120, borderRadius: 2, objectFit: 'cover' }}
              />
              <Box flex={1}>
                <Typography variant="h6">{item.ProductName}</Typography>
                <Typography color="text.secondary" mb={1}>₹{item.Price}</Typography>
                <Stack direction="row" alignItems="center" spacing={1} mb={2}>
                  <Button variant="outlined" size="small" onClick={() => onDecrease(item._id)} disabled={item.quantity <= 1}>-</Button>
                  <Typography>{item.quantity || 1}</Typography>
                  <Button variant="outlined" size="small" onClick={() => onIncrease(item._id)}>+</Button>
                  <IconButton color="error" onClick={() => onRemove(item._id)}><DeleteIcon /></IconButton>
                </Stack>
                <Button
                  variant="contained"
                  onClick={() => alert(`Buying ${item.ProductName}`)}
                  sx={{
                    backgroundColor: '#FFA500',
                    color: '#fff',
                    fontWeight: 'bold',
                    borderRadius: '30px',
                    textTransform: 'none',
                    '&:hover': { backgroundColor: '#e69500' }
                  }}
                >
                  Buy Now
                </Button>
              </Box>
            </Stack>
          </Paper>
        ))}
      </Stack>
      <Divider sx={{ my: 3 }} />
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6">Total:</Typography>
        <Typography variant="h6" fontWeight="bold">₹{totalPrice}</Typography>
      </Box>
      <Button
        variant="contained"
        fullWidth
        onClick={handleCheckout}
        sx={{
          backgroundColor: '#FFA500',
          color: '#fff',
          fontWeight: 'bold',
          borderRadius: '30px',
          textTransform: 'none',
          '&:hover': { backgroundColor: '#e69500' }
        }}
      >
        Proceed to Checkout
      </Button>
    </Box>
  );
};

export default Cart;
