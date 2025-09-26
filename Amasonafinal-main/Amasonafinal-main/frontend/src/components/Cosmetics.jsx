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
    id: 4,
    category: 'Cosmetics',
    name: 'Lipstick Set',
    price: 799,
    image: 'https://cdn.tirabeauty.com/v2/billowing-snowflake-434234/tira-p/wrkr/products/pictures/item/free/resize-w:540/1139880/76ipC-9uZV-1139880_1.jpg',
    description: 'Includes a range of vibrant shades.\nLong-lasting and smudge-proof formula.\nPerfect for all-day wear.',
  },
  
  {
    id: 8,
    category: 'Cosmetics',
    name: 'Foundation Cream',
    price: 999,
    image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRvjvlXEEICSpHptke-UxNlnXDt0ItqoEvlql23FUEbmArUSiKwY2apkRxlOhWs-ysZ8Gjk_dB1YCrOwrWhaiU8bG3LlFfNtQP_9m8XB88NYiJZylIxQWgqAWn3rtFukvSClIhipc8&usqp=CAc',
    description: 'Smooth coverage for flawless skin.\nLightweight and breathable formula.\nSuitable for all skin types.',
  },

  {
    id: 12,
    category: 'Cosmetics',
    name: 'Eye Shadow Palette',
    price: 1199,
    image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcT9RI9NNwVaUZ4F_zNeEEZfhjpf8fTvdYCz9YfcvQUAlAhJp5OwWQKbPah-TqweSMY8ukzh7rA9WRWgibs8OednAdjQwkmhjl8KvvnAdww4ioj6vVUSlbIjQxxzFNz5e4CVCmfK0S0&usqp=CAc',
    description: 'Vibrant colors for bold eye looks.\nBlendable formula with long wear.\nIncludes both mattes and shimmers.',
  },
  
  {
    id: 16,
    category: 'Cosmetics',
    name: 'Makeup Brushes',
    price: 699,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8xG9E_MiyXqRq2zzdvzReHTl8oiesHQsqcg&s',
    description: 'Complete set for flawless makeup.\nSoft bristles with sturdy handles.\nIdeal for beginners and pros.',
  },
 
  {
    id: 20,
    category: 'Cosmetics',
    name: 'Perfume Spray',
    price: 1299,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPhXjKBTooM7AbWb_SslkYzBTdFKImszMh5g&s',
    description: 'Refreshing scent that lasts long.\nPerfect for daily or evening wear.\nElegant bottle with fine mist spray.',
  },
  {
    id: 4,
    category: 'Cosmetics',
    name: 'Lipstick Set',
    price: 799,
    image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAKEObN1DHurt9ArYhP0_HsJu289n5aXp97A&s',
    description: 'Includes a range of vibrant shades.\nLong-lasting and smudge-proof formula.\nPerfect for all-day wear.',
  },
  
  {
    id: 8,
    category: 'Cosmetics',
    name: 'Foundation Cream',
    price: 999,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo7YFJPcCnc3_FJwRWS4AUbm1MacyYHPuWAA&s',
    description: 'Smooth coverage for flawless skin.\nLightweight and breathable formula.\nSuitable for all skin types.',
  },

  {
    id: 12,
    category: 'Cosmetics',
    name: 'Eye Shadow Palette',
    price: 1199,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTzrfwg5-whXdqoz242wzgN2f7gJE-tF0FUw&s',
    description: 'Vibrant colors for bold eye looks.\nBlendable formula with long wear.\nIncludes both mattes and shimmers.',
  },
  
  {
    id: 16,
    category: 'Cosmetics',
    name: 'Makeup Brushes',
    price: 699,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIJk5ijQexIWbTpl5nzJb0C6GiVXyMyKDbKQ&s',
    description: 'Complete set for flawless makeup.\nSoft bristles with sturdy handles.\nIdeal for beginners and pros.',
  },
 
  {
    id: 20,
    category: 'Cosmetics',
    name: 'Perfume Spray',
    price: 1299,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3FsthCjOjB0BJ1DcBLcZoJ4RMMmMYGuBfQA&s',
    description: 'Refreshing scent that lasts long.\nPerfect for daily or evening wear.\nElegant bottle with fine mist spray.',
  },
   {
    id: 4,
    category: 'Cosmetics',
    name: 'Lipstick Set',
    price: 799,
    image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSf-gjYbzonlpjoN2wXIYu4Wb2rn_OHvgMuYQ&s',
    description: 'Includes a range of vibrant shades.\nLong-lasting and smudge-proof formula.\nPerfect for all-day wear.',
  },
  
  {
    id: 8,
    category: 'Cosmetics',
    name: 'Foundation Cream',
    price: 999,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5ZoV99GCXzwcxt_JJWtDzJSW1qjOj2IzL0A&s',
    description: 'Smooth coverage for flawless skin.\nLightweight and breathable formula.\nSuitable for all skin types.',
  },

  {
    id: 12,
    category: 'Cosmetics',
    name: 'Eye Shadow Palette',
    price: 1199,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU3zUdF3Juls4NGEQyDfwuNxY926SNq4Ii5Q&s',
    description: 'Vibrant colors for bold eye looks.\nBlendable formula with long wear.\nIncludes both mattes and shimmers.',
  },
  
  {
    id: 16,
    category: 'Cosmetics',
    name: 'Makeup Brushes',
    price: 699,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTp7cPXngHEg1XfLr_Blbir_wwzDM7nLAAUwQ&s',
    description: 'Complete set for flawless makeup.\nSoft bristles with sturdy handles.\nIdeal for beginners and pros.',
  },
 
  {
    id: 20,
    category: 'Cosmetics',
    name: 'Perfume Spray',
    price: 1299,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSt4AdGbtSDPRDG_HtTd720QkUwezQzCd2y6Q&s',
    description: 'Refreshing scent that lasts long.\nPerfect for daily or evening wear.\nElegant bottle with fine mist spray.',
  },
  {
    id: 4,
    category: 'Cosmetics',
    name: 'Lipstick Set',
    price: 799,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoyiffDrVusZMiGfFFISpIiC9FJiVhD0teXw&s',
    description: 'Includes a range of vibrant shades.\nLong-lasting and smudge-proof formula.\nPerfect for all-day wear.',
  },
  
  {
    id: 8,
    category: 'Cosmetics',
    name: 'Foundation Cream',
    price: 999,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfhflCGtUOZkgTmRhUDnS9hl5MWpVF4fmg3A&s',
    description: 'Smooth coverage for flawless skin.\nLightweight and breathable formula.\nSuitable for all skin types.',
  },

  {
    id: 12,
    category: 'Cosmetics',
    name: 'Eye Shadow Palette',
    price: 1199,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSDomuT0LmRi_cpyWwkS9mfSsJMyUbcIVN1A&s',
    description: 'Vibrant colors for bold eye looks.\nBlendable formula with long wear.\nIncludes both mattes and shimmers.',
  },
  
  {
    id: 16,
    category: 'Cosmetics',
    name: 'Makeup Brushes',
    price: 699,
    image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6YzmGx73pOaXyCZEMV3O-DUzU4Pq4NJjFwQ&s',
    description: 'Complete set for flawless makeup.\nSoft bristles with sturdy handles.\nIdeal for beginners and pros.',
  },
 
  {
    id: 20,
    category: 'Cosmetics',
    name: 'Perfume Spray',
    price: 1299,
    image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIN3zk4tdGRxiBjdNO-byWAssIwoflGuqiHw&s',
    description: 'Refreshing scent that lasts long.\nPerfect for daily or evening wear.\nElegant bottle with fine mist spray.',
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
