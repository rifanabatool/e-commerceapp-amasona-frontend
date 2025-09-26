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
    id: 2,
    category: 'Women',
    name: 'Women Floral Dress',
    price: 1899,
    image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQr5K9gu4Mz_BEmTeQCLerpJxOUkVsU1K4Os3v1rHEVdNvIoNAfaskxJPKQvcjFJk9Qp7ndFp9dtg1baf4MCt63ATVHlK1dTJQLHfkZ3XLv',
    description: 'Elegant floral patterns for a vibrant feel.\nSoft and flowy material for comfort.\nIdeal for parties and summer outings.',
  },
    {
    id: 6,
    category: 'Women',
    name: 'Women Handbag',
    price: 2499,
    image: 'https://www.mytheresa.com/media/1094/1238/100/63/P00893178.jpg',
    description: 'Spacious and stylish everyday bag.\nMultiple compartments for organization.\nCrafted with premium faux leather.',
  },
  {
    id: 10,
    category: 'Women',
    name: 'Women Sandals',
    price: 1199,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkXeBKmoaKX-8igzluFem3LakJEcLd2G7wSA&s',
    description: 'Stylish open-toe sandal design.\nCushioned sole for extra comfort.\nGreat for casual or beachwear.',
  },
  {
    id: 14,
    category: 'Women',
    name: 'Women Jeans',
    price: 1499,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZsN1U31S9RvQ24Oi04e1mevruaAWiDIiJKQ&s',
    description: 'Flattering high-waist skinny fit.\nStretchable fabric for all-day comfort.\nTimeless look for every wardrobe.',
  },
  {
    id: 18,
    category: 'Women',
    name: 'Women Kurti',
    price: 999,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUHEi6DHBOyZk-duB2V9Hz_G088l1fqM0cnQ&s',
    description: 'Beautiful prints with elegant cut.\nLightweight and airy for comfort.\nTraditional look with modern style.',
  },
   {
    id: 2,
    category: 'Women',
    name: 'Women Floral Dress',
    price: 1899,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuI5RRdHj4-OS4XzjW0q1Xmey3RO654vTt3w&s',
    description: 'Elegant floral patterns for a vibrant feel.\nSoft and flowy material for comfort.\nIdeal for parties and summer outings.',
  },
    {
    id: 6,
    category: 'Women',
    name: 'Women Handbag',
    price: 2499,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNiSCvuejz8IhVFPKnZ0VK8iL2Rgf-NQRkaw&s',
    description: 'Spacious and stylish everyday bag.\nMultiple compartments for organization.\nCrafted with premium faux leather.',
  },
  {
    id: 10,
    category: 'Women',
    name: 'Women Sandals',
    price: 1199,
    image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTTvm0fU2O9E6CArJ6XTaH96oS90btAFCg2NAJjKqZXEjQtoA5hGASP_tHzpwW4babH-NG2GbRUyfvSPvU4HjVEBMcZ1UDVnV2QAfvDUU2Bh409msWaDf4r2qEkJQg6B0KbD-LYVA&usqp=CAc',
    description: 'Stylish open-toe sandal design.\nCushioned sole for extra comfort.\nGreat for casual or beachwear.',
  },
  {
    id: 14,
    category: 'Women',
    name: 'Women Jeans',
    price: 1499,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUGu9r_sQ4qUM3cyiunLMZkCDTshgVJErBJA&s',
    description: 'Flattering high-waist skinny fit.\nStretchable fabric for all-day comfort.\nTimeless look for every wardrobe.',
  },
  {
    id: 2,
    category: 'Women',
    name: 'Women Floral Dress',
    price: 1899,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiQdI3frbmt7_hmejirzazCtee7PB72zY-Cw&s',
    description: 'Elegant floral patterns for a vibrant feel.\nSoft and flowy material for comfort.\nIdeal for parties and summer outings.',
  },
    {
    id: 6,
    category: 'Women',
    name: 'Women Handbag',
    price: 2499,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvf8Y8E6URTY-kpw0sMCr_LanRw-l4LRwFXw&s',
    description: 'Spacious and stylish everyday bag.\nMultiple compartments for organization.\nCrafted with premium faux leather.',
  },
  {
    id: 18,
    category: 'Women',
    name: 'Women Kurti',
    price: 999,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3xvucP9zBtIhn9ydnRCjD9WV2ciVwV_ruoA&s',
    description: 'Beautiful prints with elegant cut.\nLightweight and airy for comfort.\nTraditional look with modern style.',
  },
  {
    id: 10,
    category: 'Women',
    name: 'Women Sandals',
    price: 1199,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRr37McFKxQKBCgP09sdV6Sb05tqLbRadI2Yg&s',
    description: 'Stylish open-toe sandal design.\nCushioned sole for extra comfort.\nGreat for casual or beachwear.',
  },
  {
    id: 14,
    category: 'Women',
    name: 'Women Jeans',
    price: 1499,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnQFYgjfEFtzqtvXs91KZzEgGJhtMmczhByA&s',
    description: 'Flattering high-waist skinny fit.\nStretchable fabric for all-day comfort.\nTimeless look for every wardrobe.',
  },
  {
    id: 18,
    category: 'Women',
    name: 'Women Kurti',
    price: 999,
    image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK2lh40ilP1mXVV7u_f7LJtCyxgvlakTCCMA&s',
    description: 'Beautiful prints with elegant cut.\nLightweight and airy for comfort.\nTraditional look with modern style.',
  },
   {
    id: 2,
    category: 'Women',
    name: 'Women Floral Dress',
    price: 1899,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyKTW9BFW0dJSURHS0yxlUGePee-eWryncDQ&s',
    description: 'Elegant floral patterns for a vibrant feel.\nSoft and flowy material for comfort.\nIdeal for parties and summer outings.',
  },
    {
    id: 6,
    category: 'Women',
    name: 'Women Handbag',
    price: 2499,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIkHXCcbsQQKLxh-1QEUko_HhEjqdf_B3T2A&s',
    description: 'Spacious and stylish everyday bag.\nMultiple compartments for organization.\nCrafted with premium faux leather.',
  },
  {
    id: 10,
    category: 'Women',
    name: 'Women Sandals',
    price: 1199,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3QIf0KsKFh1vhghKhQL1sGoLfGVxgrRqFPQ&s',
    description: 'Stylish open-toe sandal design.\nCushioned sole for extra comfort.\nGreat for casual or beachwear.',
  },
  {
    id: 14,
    category: 'Women',
    name: 'Women Jeans',
    price: 1499,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRm-96cte8q1yBjSudHiJGUPWapOvLg9k0S5A&s',
    description: 'Flattering high-waist skinny fit.\nStretchable fabric for all-day comfort.\nTimeless look for every wardrobe.',
  },
  {
    id: 18,
    category: 'Women',
    name: 'Women Kurti',
    price: 999,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg2RMovnNnVrDA3phjSZTepAO60gY9ESZ76A&s',
    description: 'Beautiful prints with elegant cut.\nLightweight and airy for comfort.\nTraditional look with modern style.',
  },
   {
    id: 2,
    category: 'Women',
    name: 'Women Floral Dress',
    price: 1899,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2xpCSb7rRX0LL83gEbhuEe1wFWyEd_1fUEQ&s',
    description: 'Elegant floral patterns for a vibrant feel.\nSoft and flowy material for comfort.\nIdeal for parties and summer outings.',
  },
    {
    id: 6,
    category: 'Women',
    name: 'Women Handbag',
    price: 2499,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRw3pihJHBIXQelm9Eq3npU37nGokCPnl-Gng&s',
    description: 'Spacious and stylish everyday bag.\nMultiple compartments for organization.\nCrafted with premium faux leather.',
  },
  {
    id: 10,
    category: 'Women',
    name: 'Women Sandals',
    price: 1199,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQCYj83SoD2bnWQAo8jQqZB0ACKITIc5l7HQ&s',
    description: 'Stylish open-toe sandal design.\nCushioned sole for extra comfort.\nGreat for casual or beachwear.',
  },
   {
    id: 2,
    category: 'Women',
    name: 'Women Floral Dress',
    price: 1899,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-_2GIT8XEHi0yNjOUjXpWGMcGbntciDFW3Q&s',
    description: 'Elegant floral patterns for a vibrant feel.\nSoft and flowy material for comfort.\nIdeal for parties and summer outings.',
  },
    {
    id: 6,
    category: 'Women',
    name: 'Women Handbag',
    price: 2499,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmIDdjaZ3dcNKkNs5KdFXWHbOUfB5yY8R2BQ&s',
    description: 'Spacious and stylish everyday bag.\nMultiple compartments for organization.\nCrafted with premium faux leather.',
  },
  {
    id: 10,
    category: 'Women',
    name: 'Women Sandals',
    price: 1199,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_SxUi7FFeD-wV9nz1S2kYdrfDiZ3OoQMjZQ&s',
    description: 'Stylish open-toe sandal design.\nCushioned sole for extra comfort.\nGreat for casual or beachwear.',
  },
    {
    id: 14,
    category: 'Women',
    name: 'Women Jeans',
    price: 1499,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlu7puf5ZmBx0ZZyZNOOaeTk66cvq04zqWfA&s',
    description: 'Flattering high-waist skinny fit.\nStretchable fabric for all-day comfort.\nTimeless look for every wardrobe.',
  },
  {
    id: 2,
    category: 'Women',
    name: 'Women Floral Dress',
    price: 1899,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnoeUjyISmlVJtlZlvRClwS7s3pK77HPNrcw&s',
    description: 'Elegant floral patterns for a vibrant feel.Soft and flowy material for comfort.\nIdeal for parties and summer outings.',
  },
    {
    id: 6,
    category: 'Women',
    name: 'Women Handbag',
    price: 2499,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7JYSC5nD5-u67hTby-5SADU7eQlX6Wf3CrQ&s',
    description: 'Spacious and stylish everyday bag.\nMultiple compartments for organization.\nCrafted with premium faux leather.',
  },
  {
    id: 10,
    category: 'Women',
    name: 'Women Sandals',
    price: 1199,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNZNQXmuxt9Goz-hHX5767YK7k4FCpOecwYg&s',
    description: 'Stylish open-toe sandal design.\nCushioned sole for extra comfort.\nGreat for casual or beachwear.',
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
