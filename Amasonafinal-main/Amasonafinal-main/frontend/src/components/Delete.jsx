import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Typography,
  Button,
  Grid,
} from '@mui/material';
import axios from 'axios';
import Admin from './Admin'; // Your admin navbar/component

const Delete = () => {
  const [products, setProducts] = useState([]);

  // Fetch products on page load
  useEffect(() => {
    axios.get('http://localhost:3004/view')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  // Delete product
  const handleDelete = (id) => {
    axios.delete(`http://localhost:3004/delete/${id}`)
      .then(res => {
        alert(res.data.message);
        // Remove deleted product from UI
        setProducts(prev => prev.filter(p => p._id !== id));
      })
      .catch(err => console.error(err));
  };

  return (
    <Box sx={{ p: 4, maxWidth: '1200px', mx: 'auto' }}>
      <Admin />
      <Typography variant="h4" sx={{ mb: 4, mt: 2, fontWeight: 'bold' }}>
        Delete Products
      </Typography>
      <Grid container spacing={3}>
        {products.map(product => (
          <Grid item xs={12} sm={6} md={4} key={product._id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <CardMedia
                component="img"
                height="220"
                image={product.Image}
                alt={product.ProductName}
              />
              <CardContent>
                <Typography variant="h6">{product.ProductName}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {product.Description}
                </Typography>
                <Typography variant="subtitle1" sx={{ mt: 1, fontWeight: 'bold' }}>
                  ₹{product.Price}
                </Typography>
              </CardContent>
              <CardActions>
                <Button
                  variant="contained"
                  color="error"
                  fullWidth
                  onClick={() => handleDelete(product._id)}
                  sx={{ fontWeight: 'bold', borderRadius: '30px', textTransform: 'none' }}
                >
                  Delete
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Delete;
