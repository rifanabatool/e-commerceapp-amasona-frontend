import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Typography,
  Button,
  Stack
} from '@mui/material';
import axios from 'axios';
import Navbar from './Navbar';

const Home = () => {
  const [products, setProducts] = useState([]);

  // Fetch products from backend
  useEffect(() => {
    axios.get('http://localhost:3004/view')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  // Add to cart
  const addToCart = (product) => {
    // Send only necessary fields
    const cartItem = {
      ProductName: product.ProductName,
      Description: product.Description,
      Price: product.Price,
      Image: product.Image
    };

    axios.post('http://localhost:3004/cart/add', cartItem)
      .then(res => {
        alert(res.data.message);
      })
      .catch(err => console.error(err));
  };

  const handleBuyNow = (product) => {
    alert(`Buying "${product.ProductName}"...`);
  };

  return (
    <Box sx={{ p: 4, maxWidth: '1200px', mx: 'auto' }}>
      <Navbar />
      <Typography variant="h5" sx={{ mb: 4, fontWeight: 'bold' }}>Home</Typography>

      <Grid container spacing={4}>
        {products.map(product => (
          <Grid item xs={12} sm={6} md={4} key={product._id}>
            <Card
                          sx={{
                            maxWidth:270,
                            height: 520,
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                          }}
                        >
              <CardMedia
                component="img"
                height="250"
                image={product.Image}
                alt={product.ProductName}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>
                  {product.ProductName}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  {product.Description}
                </Typography>
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 2 }}>
                  ₹{product.Price}
                </Typography>
              </CardContent>
              <Stack direction="row" spacing={2} sx={{ p: 2 }}>
                <Button
                  variant="contained"
                  onClick={() => addToCart(product)}
                  sx={{
                    backgroundColor: '#FFD700',
                    color: '#000',
                    borderRadius: '30px',
                    fontWeight: 'bold',
                    textTransform: 'none',
                    '&:hover': { backgroundColor: '#e6c200' }
                  }}
                >
                  Add to Cart
                </Button>
                <Button
                  variant="contained"
                  onClick={() => handleBuyNow(product)}
                  sx={{
                    backgroundColor: '#FFA500',
                    color: '#fff',
                    borderRadius: '30px',
                    fontWeight: 'bold',
                    textTransform: 'none',
                    '&:hover': { backgroundColor: '#e69500' }
                  }}
                >
                  Buy Now
                </Button>
              </Stack>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Home;
