import React, { useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  FormControlLabel,
  Checkbox,
  Stack,
} from '@mui/material';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';

const Payment3 = () => {
  const location = useLocation();
  const totalAmount = location.state?.total || 0;

  // Billing details state
  const [billingDetails, setBillingDetails] = useState({
    fullName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    phone: '',
  });

  // Payment state
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cod, setCod] = useState(false);

  // Handle billing detail input changes
  const handleBillingChange = (e) => {
    const { name, value } = e.target;
    setBillingDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handlePayment = () => {
    // Basic billing details validation
    for (const field in billingDetails) {
      if (!billingDetails[field]) {
        alert(`Please enter your ${field.replace(/([A-Z])/g, ' $1')}`);
        return;
      }
    }

    if (!cod) {
      if (!cardNumber) {
        alert('Please enter card number.');
        return;
      }
      if (!expiry) {
        alert('Please enter expiry date.');
        return;
      }
      alert(`Payment of ₹${totalAmount.toFixed(2)} successful via Card.\nThank you, ${billingDetails.fullName}!`);
    } else {
      alert(`Order placed with Cash on Delivery.\nTotal: ₹${totalAmount.toFixed(2)}\nThank you, ${billingDetails.fullName}!`);
    }
  };

  return (
    <Box p={4} maxWidth={600} mx="auto"><br/><br />
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Billing Details
      </Typography>

      <Paper sx={{ p: 3, mb: 4 }}>
        <Stack spacing={2}>
          <TextField
            label="Full Name"
            name="fullName"
            fullWidth
            value={billingDetails.fullName}
            onChange={handleBillingChange}
          />
          <TextField
            label="Address"
            name="address"
            fullWidth
            value={billingDetails.address}
            onChange={handleBillingChange}
          />
          <TextField
            label="City"
            name="city"
            fullWidth
            value={billingDetails.city}
            onChange={handleBillingChange}
          />
          <TextField
            label="State"
            name="state"
            fullWidth
            value={billingDetails.state}
            onChange={handleBillingChange}
          />
          <TextField
            label="Zip Code"
            name="zipCode"
            fullWidth
            value={billingDetails.zipCode}
            onChange={handleBillingChange}
          />
          <TextField
            label="Phone Number"
            name="phone"
            fullWidth
            value={billingDetails.phone}
            onChange={handleBillingChange}
          />
        </Stack>
      </Paper>

      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Payment
      </Typography>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" mb={2}>
          Total Amount: ₹{totalAmount.toFixed(2)}
        </Typography>
<Navbar/>
        <Stack spacing={2}>
          {!cod && (
            <>
              <TextField
                label="Card Number"
                fullWidth
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
              />
              <TextField
                label="Expiry Date (MM/YY)"
                fullWidth
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
              />
            </>
          )}

          <FormControlLabel
            control={
              <Checkbox
                checked={cod}
                onChange={(e) => setCod(e.target.checked)}
              />
            }
            label="Cash on Delivery"
          />
          <Button
            variant="contained"
            fullWidth
            onClick={handlePayment}
            sx={{
              backgroundColor: '#FFA500',
              color: '#fff',
              fontWeight: 'bold',
              borderRadius: '30px',
              textTransform: 'none',
              '&:hover': {
                backgroundColor: '#e69500',
              },
            }}
          >
            {cod ? 'Place Order' : 'Pay Now'}
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
};

export default Payment3;
