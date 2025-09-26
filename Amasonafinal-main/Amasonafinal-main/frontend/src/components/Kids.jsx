import React from 'react';
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Typography,
  Button,
  Stack,
} from '@mui/material';
import Navbar from './Navbar';

const products = [
    {
    id: 7,
    category: 'Kids',
    name: 'Kids Jeans',
    price: 699,
    image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrXxXIK_X7qIel5XNMh2_LeGIMRggAvkzJnA&s',
    description: 'Durable denim built for active kids.\nComfortable fit with adjustable waist.\nStylish design for daily wear.',
  },
  {
    id: 3,
    category: 'Kids',
    name: 'Kids T-Shirt',
    price: 499,
    image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQF7RPhhK3Ms4aDLcdhCPaLiH9vcGWVEqhVlrFb16FUszH_NJ49KHgRPskhVNI4fId1m0B6XjUAdhXWZJKCyS3h3MgZKx-tx18Tg9Kj-ohV8DsoIj7ZVrLErw',
    description: 'Fun and colorful graphic print tee.\nMade with 100% cotton fabric.\nPerfect for everyday play and comfort.',
  },
  {
    id: 11,
    category: 'Kids',
    name: 'Kids Shoes',
    price: 999,
    image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQPfPgRdJfesF1An8WFroDLIl7eZoN6FfV_A&s',
    description: 'Supportive and durable for little feet.\nEasy slip-on design with velcro.\nIdeal for school or outdoor play.',
  },
  {
    id: 15,
    category: 'Kids',
    name: 'Kids Jacket',
    price: 1299,
    image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVMbE-4HQ8OuUX2tAjatgVEDZkZThutBPqtg&s',
    description: 'Warm and cozy winter jacket.\nFun colors kids will love.\nBuilt to keep up with active play.',
  },
    {
    id: 19,
    category: 'Kids',
    name: 'Kids Cap',
    price: 299,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRispcltknDs__q4bZwQ7Gs0ypfS39w4tsVpA&s',
    description: 'Cool and colorful cap for kids.\nAdjustable strap for secure fit.\nGreat for sun protection outdoors.',
  },
  {
    id: 7,
    category: 'Kids',
    name: 'Kids Jeans',
    price: 699,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4UDg61ojVNtUMd0oTeF8Ao3hlnBDBq7hwWg&s',
    description: 'Durable denim built for active kids.\nComfortable fit with adjustable waist.\nStylish design for daily wear.',
  },
  {
    id: 3,
    category: 'Kids',
    name: 'Kids T-Shirt',
    price: 499,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRR5-C3NvyFHJ1XPVcOH6ajdOIHjXlF2zxBHw&s',
    description: 'Fun and colorful graphic print tee.\nMade with 100% cotton fabric.\nPerfect for everyday play and comfort.',
  },
  {
    id: 11,
    category: 'Kids',
    name: 'Kids Shoes',
    price: 999,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPhvZCkdiD4stvzV5ywfx7p-InSZdwVqke9w&s',
    description: 'Supportive and durable for little feet.\nEasy slip-on design with velcro.\nIdeal for school or outdoor play.',
  },
  {
    id: 15,
    category: 'Kids',
    name: 'Kids Jacket',
    price: 1299,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVi2bcYFEVnuLz2YxdOpDiNvJXOpMfwRe-Ug&s',
    description: 'Warm and cozy winter jacket.\nFun colors kids will love.\nBuilt to keep up with active play.',
  },
    {
    id: 19,
    category: 'Kids',
    name: 'Kids Cap',
    price: 299,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUxmPiTbXijon5GKnw1y0_2sAAwkarwRa0rw&s',
    description: 'Cool and colorful cap for kids.\nAdjustable strap for secure fit.\nGreat for sun protection outdoors.',
  },
  {
    id: 7,
    category: 'Kids',
    name: 'Kids Jeans',
    price: 699,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxJ3idvyWPab6X2RsuJo05Px8rzYITQdVYsw&s',
    description: 'Durable denim built for active kids.\nComfortable fit with adjustable waist.\nStylish design for daily wear.',
  },
  {
    id: 3,
    category: 'Kids',
    name: 'Kids T-Shirt',
    price: 499,
    image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLbYDtqFm1I5pwDsknQnD43Tz20qbaRJ-kPg&s',
    description: 'Fun and colorful graphic print tee.\nMade with 100% cotton fabric.\nPerfect for everyday play and comfort.',
  },
  {
    id: 11,
    category: 'Kids',
    name: 'Kids Shoes',
    price: 999,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSqkaaVqMZJOV3yptUFH2xTChcguXRAzdM1A&s',
    description: 'Supportive and durable for little feet.\nEasy slip-on design with velcro.\nIdeal for school or outdoor play.',
  },
  {
    id: 15,
    category: 'Kids',
    name: 'Kids Jacket',
    price: 1299,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSja8mqx639OS7gb5YKxKFwhLmsUNN2R8AAhw&s',
    description: 'Warm and cozy winter jacket.\nFun colors kids will love.\nBuilt to keep up with active play.',
  },
    {
    id: 19,
    category: 'Kids',
    name: 'Kids Cap',
    price: 299,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzqgaEoMZVEuekhkz1sUFymqWftLUkZ5U2xg&s',
    description: 'Cool and colorful cap for kids.\nAdjustable strap for secure fit.\nGreat for sun protection outdoors.',
  },
  {
    id: 7,
    category: 'Kids',
    name: 'Kids Jeans',
    price: 699,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCaGku6jxG1QYoSxTzTyY-vcWtuerSIMRxmg&s',
    description: 'Durable denim built for active kids.\nComfortable fit with adjustable waist.\nStylish design for daily wear.',
  },
  {
    id: 3,
    category: 'Kids',
    name: 'Kids T-Shirt',
    price: 499,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBjoWRVQbhsp-6XHdLK82ZQGSEWS2wvrf7GQ&s',
    description: 'Fun and colorful graphic print tee.\nMade with 100% cotton fabric.\nPerfect for everyday play and comfort.',
  },
  {
    id: 11,
    category: 'Kids',
    name: 'Kids Shoes',
    price: 999,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwC8UD758AUdFJ8u8dwgH0xQ6i0QjPIIBRUg&s',
    description: 'Supportive and durable for little feet.\nEasy slip-on design with velcro.\nIdeal for school or outdoor play.',
  },
  {
    id: 15,
    category: 'Kids',
    name: 'Kids Jacket',
    price: 1299,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReevcl8czGYUTDrXYNjUoU0T7LDFd9A_fiQA&s',
    description: 'Warm and cozy winter jacket.\nFun colors kids will love.\nBuilt to keep up with active play.',
  },
    {
    id: 19,
    category: 'Kids',
    name: 'Kids Cap',
    price: 299,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlZui4tVKpdaEeRbQQyFUsduhZGKMVIryYuw&s',
    description: 'Cool and colorful cap for kids.\nAdjustable strap for secure fit.\nGreat for sun protection outdoors.',
  },
  ];

const Home = ({ addToCart }) => {
  const handleBuyNow = (product) => {
    alert(`Buying "${product.name}"...`);
  };

  return (
    <Box sx={{ p: 4, maxWidth: '1200px', mx: 'auto' }}>
      <Navbar />
      <Typography variant="h5" sx={{ mb: 4, fontWeight: 'bold' }}>
        Home
      </Typography>

      <Grid container spacing={2}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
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
                    onClick={() => addToCart(product)}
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
                    onClick={() => handleBuyNow(product)}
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
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};
export default Home;
