import React, { useEffect, useState } from 'react';
import {
  Card,
  Stack,
  CardActions,
  CardContent,
  CardMedia,
  Button,
  Typography,
  Grid,
} from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Admin from './Admin';

const Viewproduct = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  // Fetch products
  useEffect(() => {
    axios.get("http://localhost:3004/view")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  // Delete product
  const deleteProduct = (id) => {
    axios.delete(`http://localhost:3004/delete/${id}`)
      .then((res) => {
        alert(res.data.message);
        setProducts((prev) => prev.filter((p) => p._id !== id));
      })
      .catch((err) => console.error("Error deleting product:", err));
  };

  // Update product → navigate to Add page with state
  const updateProduct = (product) => {
    navigate("/add", { state: { val: product } });
  };

  // Add product to cart
  const addToCart = (product) => {
    axios.post("http://localhost:3004/cart/add", product)
      .then((res) => {
        alert(res.data.message);
        navigate("/home"); // redirect to home page after adding
      })
      .catch((err) => console.error("Error adding to cart:", err));
  };

  return (
    <div>
      <Admin />
      <br /><br /><br /><br />
      <Grid container spacing={3}>
        {products.map((product) => (
          <Grid item xs={12} md={4} sm={6} key={product._id}>
            <Card
              sx={{
                maxWidth:270,
                height: 420,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <CardMedia
                sx={{ height: 300, width:300}}
                image={product.Image}
                title={product.ProductName}
              />
              <CardContent>
                <Typography gutterBottom variant="h6" component="div">
                  {product.ProductName}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {product.Description}
                </Typography>
                <Typography
                  variant="subtitle1"
                  sx={{ mt: 1, fontWeight: "bold", color: "#000" }}
                >
                  ₹{product.Price}
                </Typography>
              </CardContent>
              <CardActions sx={{ justifyContent: "space-between", px: 2, pb: 2 }}>
                <Stack direction="row" spacing={2}>
                  <Button
                    variant="contained"
                    onClick={() => deleteProduct(product._id)}
                    sx={{
                      backgroundColor: '#ad1717ff',
                      color: '#fff',
                      borderRadius: '30px',
                      textTransform: 'none',
                      fontWeight: 'bold',
                      '&:hover': {
                        backgroundColor: '#f10202ff',
                      },
                    }}
                  >
                    Delete
                  </Button>
                  <Button
                    size="medium"
                    variant="contained"
                    onClick={() => updateProduct(product)}
                    sx={{
                      backgroundColor: "#FFD700",
                      borderRadius: '30px',
                      textTransform: 'none',
                      color: "#000",
                      fontWeight: "bold",
                      "&:hover": {
                        backgroundColor: "#e6c200",
                      },
                    }}
                  >
                    Update
                  </Button>
                  <Button
                    size="medium"
                    variant="contained"
                    onClick={() => addToCart(product)}
                    sx={{
                      backgroundColor: "#FFA500",
                      borderRadius: '30px',
                      textTransform: 'none',
                      color: "#000",
                      fontWeight: "bold",
                    }}
                  >
                    Add
                  </Button>
                </Stack>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default Viewproduct;
