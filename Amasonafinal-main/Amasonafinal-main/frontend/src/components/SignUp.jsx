import React, { useState } from 'react';
import { TextField, Typography, Button, Stack } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const SignUp = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Phone must be 10 digits';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await axios.post("http://localhost:3004/signup", {
        Name: formData.name,
        Email: formData.email,
        Phone: formData.phone,
        Password: formData.password,
      });

      alert(res.data); // ✅ lowercase alert

      navigate('/home'); // redirect after signup
    } catch (err) {
      console.error("Signup error:", err);
      alert("An error occurred while signing up");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      style={{
        maxWidth: 400,
        margin: '0 auto',
        padding: '2rem',
      }}
    >
      <Typography
        variant="h4"
        align="center"
        sx={{ fontWeight: 'bold', mb: 3, color: '#000000ff' }}
      >
        Create an Account
      </Typography>

      <Stack spacing={2}>
        <TextField
          label="Name"
          name="name"
          variant="outlined"
          value={formData.name}
          onChange={handleChange}
          error={Boolean(errors.name)}
          helperText={errors.name}
          size="medium"
        />

        <TextField
          label="Email"
          name="email"
          type="email"
          variant="outlined"
          value={formData.email}
          onChange={handleChange}
          error={Boolean(errors.email)}
          helperText={errors.email}
          size="medium"
        />

        <TextField
          label="Phone"
          name="phone"
          variant="outlined"
          value={formData.phone}
          onChange={handleChange}
          error={Boolean(errors.phone)}
          helperText={errors.phone}
          size="medium"
        />

        <TextField
          label="Password"
          name="password"
          type="password"
          variant="outlined"
          value={formData.password}
          onChange={handleChange}
          error={Boolean(errors.password)}
          helperText={errors.password}
          size="medium"
        />

        <Button
          type="submit"
          variant="contained"
          size="medium"
          sx={{
            mt: 1,
            py: 1.5,
            borderRadius: '999px',
            backgroundColor: '#ffa515',
            color: '#0a0a0a',
            fontWeight: 'bold',
            fontSize: '1rem',
            '&:hover': {
              backgroundColor: '#d27007',
            },
          }}
        >
          Sign Up
        </Button>
      </Stack>

      <Typography
        variant="body2"
        align="center"
        sx={{ color: '#555', mt: 2 }}
      >
        Already have an account?{' '}
        <Button
          onClick={() => navigate('/login')}
          sx={{ color: '#ffa515', fontWeight: 'bold' }}
        >
          Login
        </Button>
      </Typography>
    </form>
  );
};

export default SignUp;
