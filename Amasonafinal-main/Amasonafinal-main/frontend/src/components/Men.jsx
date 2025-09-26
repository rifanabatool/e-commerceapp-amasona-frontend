import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Typography,
  Button,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import Navbar from './Navbar';

// Sample men products (shortened for example)
const menProducts = [
  {
    id: 1,
    category: 'Men',
    name: 'Men Slim Fit Shirt',
    price: 1499,
    image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSvsFg0EboFt4P5NOLpjDKGm0k8L0CO8ZfL6ngFd2afKAcnFxD-hOi5AUdJgOzTcNDE4ziXZcuBcBO4mGeRuAfBN6WGTb-09W3zmI2j8YH4oLOitmK6OIYOgg',
    description: 'Stylish slim fit design for a modern look.\nMade with breathable cotton fabric.\nPerfect for casual or formal occasions.',
  },
    {
    id: 5,
    category: 'Men',
    name: 'Men Denim Jacket',
    price: 2399,
    image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvd9YLfmwvgQz6S1UNV-tEf92JXbY3bzwqsQ&s',
    description: 'Classic denim look with a rugged edge.\nDurable and comfortable material.\nA staple for any casual outfit.',
  },
    {
    id: 13,
    category: 'Men',
    name: 'Men Running Shoes',
    price: 2999,
    image: 'https://paragonfootwear.com/cdn/shop/products/k1015g_blk_1.jpg?v=1756716011&width=1920',
    description: 'Lightweight with breathable mesh.\nCushioned sole for impact support.\nDesigned for everyday runs.',
  },
  {
    id: 17,
    category: 'Men',
    name: 'Men Polo T-Shirt',
    price: 999,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzhTvOkZkLuttnu6LyhRQnV0_yvPq0X4EE6g&s',
    description: 'Classic polo with a modern twist.\nBreathable cotton blend material.\nPerfect for smart-casual wear.',
  },
   {
    id: 1,
    category: 'Men',
    name: 'Men Slim Fit Shirt',
    price: 1499,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpTx1VMll1lXdyu4WcvwMngt99Jx48d6OXsw&s',
    description: 'Stylish slim fit design for a modern look.\nMade with breathable cotton fabric.\nPerfect for casual or formal occasions.',
  },
    {
    id: 5,
    category: 'Men',
    name: 'Men Denim Jacket',
    price: 2399,
    image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvBmMxQhyzgHs6W6iYi7g-oSyEboZw3UNeXQ&s',
    description: 'Classic denim look with a rugged edge.\nDurable and comfortable material.\nA staple for any casual outfit.',
  },
   {
    id: 9,
    category: 'Men',
    name: 'Men Casual Pants',
    price: 1299,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLT6USKxwpPvbrwuphi5x4g67vXrbQxuDcOQ&s',
    description: 'Comfort meets style in these pants.\nPerfect for work or weekend outings.\nSoft fabric with a modern fit.',
  },
    {
    id: 13,
    category: 'Men',
    name: 'Men Running Shoes',
    price: 2999,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeW2tk1Bggs8N5GkTjhj8yuAX7ZNb24eeDdQ&s',
    description: 'Lightweight with breathable mesh.\nCushioned sole for impact support.\nDesigned for everyday runs.',
  },
  {
    id: 17,
    category: 'Men',
    name: 'Men Polo T-Shirt',
    price: 999,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDTb7Ga5OBoF7Pl_ej4J7gPlxJVSgySYb7Gw&s',
    description: 'Classic polo with a modern twist.\nBreathable cotton blend material.\nPerfect for smart-casual wear.',
  },
   {
    id: 1,
    category: 'Men',
    name: 'Men Slim Fit Shirt',
    price: 1499,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkXCeFzdk6Aw9S8vrJMzMH5bPI27o2EJd1FA&s',
    description: 'Stylish slim fit design for a modern look.\nMade with breathable cotton fabric.\nPerfect for casual or formal occasions.',
  },
    {
    id: 5,
    category: 'Men',
    name: 'Men Denim Jacket',
    price: 2399,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIVtF3MlmOltMeSWcqPEs4dk0ol3WMEe2tIw&s',
    description: 'Classic denim look with a rugged edge.\nDurable and comfortable material.\nA staple for any casual outfit.',
  },
   {
    id: 9,
    category: 'Men',
    name: 'Men Casual Pants',
    price: 1299,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-THs8mNy-BW7-Hp-JqiSCfW3LES3tr9jBnw&s',
    description: 'Comfort meets style in these pants.\nPerfect for work or weekend outings.\nSoft fabric with a modern fit.',
  },
    {
    id: 13,
    category: 'Men',
    name: 'Men Running Shoes',
    price: 2999,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDkD637Fw_fK279m56ABI6HhET9w_wqTAJHw&s',
    description: 'Lightweight with breathable mesh.\nCushioned sole for impact support.\nDesigned for everyday runs.',
  },
  {
    id: 17,
    category: 'Men',
    name: 'Men Polo T-Shirt',
    price: 999,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuNxAKbZKLXdnd7fmIdaYKESCpub0Xwr6aaw&s',
    description: 'Classic polo with a modern twist.\nBreathable cotton blend material.\nPerfect for smart-casual wear.',
  },
   {
    id: 1,
    category: 'Men',
    name: 'Men Slim Fit Shirt',
    price: 1499,
    image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzB2Pd0uMo2saGx0qYV2IT3neXzCqpcZ2ykA&s',
    description: 'Stylish slim fit design for a modern look.\nMade with breathable cotton fabric.\nPerfect for casual or formal occasions.',
  },
    {
    id: 5,
    category: 'Men',
    name: 'Men Denim Jacket',
    price: 2399,
    image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIILtjxOnazEVPRn99NvAq1zm_UvBJ2sN0jg&s',
    description: 'Classic denim look with a rugged edge.\nDurable and comfortable material.\nA staple for any casual outfit.',
  },
   {
    id: 9,
    category: 'Men',
    name: 'Men Casual Pants',
    price: 1299,
    image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUNl-Fhen92EqTAJmccMAnnolc6YyebmjqSg&s',
    description: 'Comfort meets style in these pants.\nPerfect for work or weekend outings.\nSoft fabric with a modern fit.',
  },
    {
    id: 13,
    category: 'Men',
    name: 'Men Running Shoes',
    price: 2999,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJ32ceYhvZXRghBY8PHqrwsa58WA5YltOzxg&s',
    description: 'Lightweight with breathable mesh.\nCushioned sole for impact support.\nDesigned for everyday runs.',
  },
  {
    id: 17,
    category: 'Men',
    name: 'Men Polo T-Shirt',
    price: 999,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsyt5_RuZ37Eo7FA5hru_vOSrSSdnW5wmx9A&s',
    description: 'Classic polo with a modern twist.\nBreathable cotton blend material.\nPerfect for smart-casual wear.',
  },
  // Add other products here...
];

const MenPage = ({ addToCart }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [open, setOpen] = useState(false);

  const handleBuyNow = (product) => {
    alert(`Buying "${product.name}"...`);
  };

  const handleCardClick = (product) => {
    setSelectedProduct(product);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedProduct(null);
  };

  return (
    <Box sx={{ p: 4, maxWidth: '1200px', mx: 'auto' }}>
      <Navbar />
      <Typography variant="h5" sx={{ mb: 4, fontWeight: 'bold' }}>
        Men Collection
      </Typography>

      <Grid container spacing={2}>
        {menProducts.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <Box onClick={() => handleCardClick(product)} sx={{ cursor: 'pointer' }}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <CardMedia
                  component="img"
                  height="230"
                  image={product.image}
                  alt={product.name}
                />
                <CardContent>
                  <Typography variant="subtitle1" fontWeight="bold">
                    {product.name}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ whiteSpace: 'pre-line', mt: 1, mb: 1.5 }}
                  >
                    {product.description}
                  </Typography>
                  <Typography variant="body1" sx={{ mt: 1, mb: 2 }}>
                    ₹{product.price}
                  </Typography>
                  <Stack direction="row" spacing={2}>
                    <Button
                      variant="contained"
                      onClick={(e) => {
                        e.stopPropagation(); // Prevent opening modal
                        addToCart(product);
                      }}
                      sx={{
                        backgroundColor: '#FFD700',
                        color: '#000',
                        borderRadius: '30px',
                        textTransform: 'none',
                        fontWeight: 'bold',
                        '&:hover': {
                          backgroundColor: '#e6c200',
                        },
                      }}
                    >
                      Add to Cart
                    </Button>

                    <Button
                      variant="contained"
                      onClick={(e) => {
                        e.stopPropagation(); // Prevent opening modal
                        handleBuyNow(product);
                      }}
                      sx={{
                        backgroundColor: '#FFA500',
                        color: '#fff',
                        borderRadius: '30px',
                        textTransform: 'none',
                        fontWeight: 'bold',
                        '&:hover': {
                          backgroundColor: '#e69500',
                        },
                      }}
                    >
                      Buy Now
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </Box>
          </Grid>
        ))}
      </Grid>

      {/* Product Modal */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        {selectedProduct && (
          <>
            <DialogTitle>{selectedProduct.name}</DialogTitle>
            <DialogContent>
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                style={{ width: '100%', borderRadius: '10px', marginBottom: '20px' }}
              />
              <Typography variant="body1" sx={{ whiteSpace: 'pre-line', mb: 2 }}>
                {selectedProduct.description}
              </Typography>
              <Typography variant="h6">₹{selectedProduct.price}</Typography>
            </DialogContent>
            <DialogActions>
              <Button
                onClick={() => {
                  addToCart(selectedProduct);
                  handleClose();
                }}
                variant="contained"
                sx={{ backgroundColor: '#FFD700', color: '#000' }}
              >
                Add to Cart
              </Button>
              <Button onClick={handleClose} color="error">
                Close
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default MenPage;
