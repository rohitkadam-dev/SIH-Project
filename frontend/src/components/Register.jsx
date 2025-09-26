// src/components/Register.jsx

import { useState } from 'react';
import { registerUser } from '../api/auth';
import { Box, Button, FormControl, FormHelperText, FormLabel, Input, Sheet, Typography, Link } from '@mui/joy';
import { Link as RouterLink } from 'react-router-dom';

function Register() {
  // 1. Expanded state to match the new fields
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    campusName: '',
    campusLocation: '',
    email: '', // This will serve as our "Verification" ID
    password: '',
    confirmPassword: '',
    department: '', // For faculty
    personalEmail: '', // For students
  });
  const [error, setError] = useState('');

  // A single handler to update the state
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // 2. Client-side password match validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setError('');

    try {
      // 3. Send the updated data structure to the backend
      await registerUser({
        first_name: formData.firstName,
        last_name: formData.lastName,
        campus_name: formData.campusName,
        campus_location: formData.campusLocation,
        email: formData.email,
        password: formData.password,
        department: formData.department,
        personal_email: formData.personalEmail,
        role: 'student'
      });
      alert('Registration successful! Please log in.');
    } catch (error) {
      alert('Registration failed. The email might already be in use.');
      console.error('There was an error registering!', error);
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
          width: { xs: '100%', sm: 450 },
          p: 4,
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}
      >
        <Box sx={{ mb: 2 }}>
          <Typography level="h3" sx={{ mb: 1, letterSpacing: '-0.02em' }}>
            Create Account
          </Typography>
          <Typography level="body-sm" color="neutral">
            Join our academic community
          </Typography>
        </Box>

        <FormControl required>
          <FormLabel>First Name</FormLabel>
          <Input name="firstName" type="text" value={formData.firstName} onChange={handleChange} />
        </FormControl>

        <FormControl required>
          <FormLabel>Last Name</FormLabel>
          <Input name="lastName" type="text" value={formData.lastName} onChange={handleChange} />
        </FormControl>

        <FormControl required>
          <FormLabel>Campus Name</FormLabel>
          <Input name="campusName" type="text" value={formData.campusName} onChange={handleChange} />
        </FormControl>

        <FormControl>
          <FormLabel>Campus Location</FormLabel>
          <Input name="campusLocation" type="text" value={formData.campusLocation} onChange={handleChange} />
        </FormControl>
        
        <FormControl required>
          <FormLabel>Verification (University Email ID)</FormLabel>
          <Input name="email" type="email" value={formData.email} onChange={handleChange} />
        </FormControl>

        <FormControl>
          <FormLabel>Personal Email (Optional)</FormLabel>
          <Input name="personalEmail" type="email" value={formData.personalEmail} onChange={handleChange} />
        </FormControl>

        <FormControl>
          <FormLabel>Department (For Faculty)</FormLabel>
          <Input name="department" type="text" value={formData.department} onChange={handleChange} />
        </FormControl>

        <FormControl required error={!!error}>
          <FormLabel>Password</FormLabel>
          <Input name="password" type="password" value={formData.password} onChange={handleChange} />
        </FormControl>

        <FormControl required error={!!error}>
          <FormLabel>Confirm Password</FormLabel>
          <Input name="confirmPassword" type="password" value={formData.confirmPassword} onChange={handleChange} />
          {error && <FormHelperText>{error}</FormHelperText>}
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
          Create Account
        </Button>

        <Typography level="body-sm" textAlign="center">
          Already have an account?{' '}
          <Link component={RouterLink} to="/login">
            Sign in
          </Link>
        </Typography>
      </Sheet>
    </Box>
  );
}

export default Register;