// src/components/Login.jsx

import { useState } from 'react';
import { loginUser } from '../api/auth';
import { Box, Button, FormControl, FormLabel, Input, Sheet, Typography, Link } from '@mui/joy';
import { Link as RouterLink } from 'react-router-dom';

function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await loginUser({ email, password });
      const token = data.access_token || data.accessToken;
      if (token) {
        localStorage.setItem('token', token);
      }
      onLoginSuccess?.(token);
    } catch (error) {
      alert('Login failed: Invalid email or password');
      console.error('There was an error logging in!', error);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      <Sheet
        component="form"
        onSubmit={handleSubmit}
        sx={{
          width: { xs: '100%', sm: 400 },
          p: 4,
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}
      >
        <Box sx={{ mb: 2 }}>
          <Typography level="h3" sx={{ mb: 1, letterSpacing: '-0.02em' }}>
            Welcome back
          </Typography>
          <Typography level="body-sm" color="neutral">
            Please sign in to continue
          </Typography>
        </Box>
        <FormControl>
          <FormLabel>Email</FormLabel>
          <Input
            name="email"
            type="email"
            placeholder="johndoe@email.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </FormControl>
        <FormControl>
          <FormLabel>Password</FormLabel>
          <Input
            name="password"
            type="password"
            placeholder="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </FormControl>
        <Button 
          type="submit" 
          sx={{ 
            mt: 2,
            bgcolor: '#000',
            color: '#fff',
            '&:hover': { bgcolor: '#333' },
          }}
        >
          Sign in
        </Button>

        <Typography level="body-sm" textAlign="center">
          Don't have an account?{' '}
          <Link component={RouterLink} to="/register">
            Sign up
          </Link>
        </Typography>
      </Sheet>
    </Box>
  );
}

export default Login;