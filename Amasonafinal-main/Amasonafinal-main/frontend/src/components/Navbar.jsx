import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  InputBase,
  Stack,
  Menu,
  MenuItem,
  Button,
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import HomeIcon from '@mui/icons-material/Home';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PaymentIcon from '@mui/icons-material/Payment';
import { Link, useNavigate } from 'react-router-dom';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import LogoutIcon from '@mui/icons-material/Logout';

const Navbar = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const navigate = useNavigate();

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleProfile = () => {
    handleMenuClose();
    navigate('/profile');
  };

  const handleLogout = () => {
    handleMenuClose();
    // You can clear user session here if stored
    navigate('/login');
  };

  return (
    <AppBar position="fixed" sx={{ backgroundColor: '#ffa515', boxShadow: 'none' }}>
      <Toolbar sx={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Link to='/profile'>
        <IconButton sx={{ color: 'black' }} ><AccountCircleIcon/></IconButton>
        </Link>
          {/* Logo */}
          <Link to='/home'>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRR7xbUVkLMh7-sCFxaXARD8-i9J68CjcPQnw&s"
                alt="Logo"
                style={{ width: 30, height: 30, marginRight: 8, borderRadius: '50%' }}
              />
              <Typography
                variant="h6"
                sx={{ color: 'black', fontWeight: 'bold', textDecoration: 'none' }}
              >
                Amasona
              </Typography>
            </Box>
          </Link>
        </Stack>

        <Stack direction="row" spacing={2} alignItems="center">
          {/* Nav Links */}
          {[
            { label: 'Men', path: '/men' },
            { label: 'Women', path: '/women' },
            { label: 'Kids', path: '/kids' },
            { label: 'Cosmetics', path: '/cosmetics' },
          ].map(({ label, path }) => (
            <Typography
              key={label}
              component={Link}
              to={path}
              sx={{
                color: 'black',
                fontWeight: 'normal',
                textDecoration: 'underline',
                cursor: 'pointer',
                '&:hover': { color: '#d27007' },
              }}
            >
              {label}
            </Typography>
          ))}

          {/* Search Bar */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              bgcolor: 'white',
              px: 1.5,
              py: 0.5,
              borderRadius: 5,
              minWidth: '180px',
            }}
          >
            <SearchIcon sx={{ color: 'gray', mr: 1 }} />
            <InputBase
              placeholder="Search..."
              sx={{ color: 'black', width: '100%' }}
            />
          </Box>

          {/* Icons */}
          <Link to='/cart'>
            <IconButton sx={{ color: 'black' }}>
              <ShoppingCartIcon />
            </IconButton>
          </Link>

          <Link to='/payment'>
            <IconButton sx={{ color: 'black' }}>
              <PaymentIcon />
            </IconButton>
          </Link>

           <Link to='/logout'>
        <IconButton sx={{ color: 'black' }} >< LogoutIcon/></IconButton>
        </Link>

        </Stack>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
