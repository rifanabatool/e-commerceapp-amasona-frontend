
// components/Profile.js
import React, { useState } from 'react';
import { Avatar, Box, Typography, Paper, Divider, Stack, Button, TextField } from '@mui/material';
import Navbar from './Navbar';

const Profile = () => {
  // Initial user data (could also come from localStorage)
  const initialUser = {
    name: 'Rifana Batool',
    email: 'rifanabatool123@gmail.com',
    phone: '+91 98765 43210',
    address: '123, MG Road, Bangalore',
    avatar: '/broken-image.jpg',
  };

  const [user, setUser] = useState(initialUser);
  const [editing, setEditing] = useState(false); // toggle edit mode
  const [formData, setFormData] = useState(initialUser);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setUser(formData);
    setEditing(false);
    alert('Profile updated successfully!');
    // Optionally: send updated data to backend via axios here
  };

  const handleEditClick = () => {
    setEditing(true);
  };

  return (
    <>
      <Navbar />

      <Box
        sx={{
          minHeight: '75vh',
          backgroundColor: '#f9f9f9',
          py: 12,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <Paper
          elevation={3}
          sx={{
            p: 4,
            borderRadius: 4,
            maxWidth: 500,
            width: '100%',
            textAlign: 'center',
          }}
        >
          <Avatar
            src={user.avatar}
            sx={{ width: 100, height: 100, mx: 'auto', mb: 2 }}
          />

          {!editing ? (
            <>
              <Typography variant="h5" fontWeight="bold">
                {user.name}
              </Typography>
              <Typography variant="subtitle1" color="text.secondary">
                {user.email}
              </Typography>

              <Divider sx={{ my: 3 }} />

              <Stack spacing={1} sx={{ textAlign: 'left' }}>
                <Typography variant="body1">
                  <strong>Phone:</strong> {user.phone}
                </Typography>
                <Typography variant="body1">
                  <strong>Address:</strong> {user.address}
                </Typography>
              </Stack>

              <Button
                variant="contained"
                sx={{ mt: 4, backgroundColor: '#ffa515', fontWeight: 'bold' }}
                onClick={handleEditClick}
              >
                Edit Profile
              </Button>
            </>
          ) : (
            <>
              <Stack spacing={2} sx={{ textAlign: 'left' }}>
                <TextField
                  label="Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  fullWidth
                />
                <TextField
                  label="Email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  fullWidth
                />
                <TextField
                  label="Phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  fullWidth
                />
                <TextField
                  label="Address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  fullWidth
                />
              </Stack>

              <Button
                variant="contained"
                sx={{ mt: 4, backgroundColor: '#ffa515', fontWeight: 'bold' }}
                onClick={handleSave}
              >
                Save Changes
              </Button>
            </>
          )}
        </Paper>
      </Box>
    </>
  );
};

export default Profile;
