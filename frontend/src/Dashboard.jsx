import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Typography } from '@mui/joy';
import axios from 'axios';
import Header from './layout/Header';
import Sidebar from './layout/Sidebar';

function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [testMessage, setTestMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      // For demo purposes, we'll allow access without token
      console.log('Demo mode: Accessing dashboard without authentication');
      // Uncomment below line to enforce authentication
      // navigate('/login');
    }
  }, [navigate]);

  const testBackend = async () => {
    try {
      const response = await axios.get('/api/test');
      setTestMessage(response.data.message);
    } catch (error) {
      setTestMessage('Failed to connect to backend');
      console.error('Backend connection failed:', error);
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header onSidebarToggle={() => setSidebarOpen(!sidebarOpen)} />
      <Sidebar open={sidebarOpen} />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          ml: { xs: 0, md: '240px' },
          mt: '64px',
          p: 3,
          transition: 'margin 0.2s ease',
        }}
      >
        <Button onClick={testBackend}>Test Backend Connection</Button>
        {testMessage && (
          <Typography sx={{ mt: 2 }}>{testMessage}</Typography>
        )}
        {/* Dashboard content will go here */}
        {/* This area will be populated based on the selected menu item */}
      </Box>
    </Box>
  );
}

export default Dashboard;
