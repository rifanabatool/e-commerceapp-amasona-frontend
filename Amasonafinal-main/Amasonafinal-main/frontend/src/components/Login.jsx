import React, { useState } from 'react';
import { TextField, Typography, Button, Stack } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({});

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Validate form
  const validate = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email address';
    
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle login
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await axios.post("http://localhost:3004/login", {
        Email: formData.email,
        Password: formData.password,
      });

      alert(res.data.message);

      if (res.data.message === "Logged in successfully") {
        localStorage.setItem('user', JSON.stringify({
          Email: res.data.Email,
          Name: res.data.Name,
          Password: res.data.Password,
          userType: res.data.userType,
          id: res.data.userId,
        }));

        if (res.data.userType === "admin") navigate("/admin");
        else navigate("/home");
      }
    } catch (err) {
      console.error("Login error:", err);
      alert("An error occurred during login");
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Stack spacing={3} sx={{ maxWidth: 400, mx: "auto", mt: 5 }}>
        <Typography variant="h4" align="center" sx={{ fontWeight: "bold", color: "#333" }}>
          Welcome to Amasona
        </Typography>

        <TextField
          label="Email"
          name="email"
          variant="outlined"
          size="medium"
          value={formData.email}
          onChange={handleChange}
          error={Boolean(errors.email)}
          helperText={errors.email}
          fullWidth
        />

        <TextField
          label="Password"
          name="password"
          type="password"
          variant="outlined"
          size="medium"
          value={formData.password}
          onChange={handleChange}
          error={Boolean(errors.password)}
          helperText={errors.password}
          fullWidth
        />

        <Button
          type="submit"
          variant="contained"
          size="medium"
          fullWidth
          sx={{
            mt: 1,
            py: 1.2,
            borderRadius: '999px',
            backgroundColor: '#ffa515',
            color: '#0a0a0a',
            fontWeight: 'bold',
            fontSize: '1rem',
            '&:hover': { backgroundColor: '#d27007' },
          }}
        >
          Login
        </Button>
      </Stack>
    </form>
  );
};

export default Login;
