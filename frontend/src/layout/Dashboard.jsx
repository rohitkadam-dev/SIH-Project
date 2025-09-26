import { useState } from 'react';
import { Box } from '@mui/joy';
import Header from './Header';
import Sidebar from './Sidebar';

function DashboardLayout({ title, role = 'Student', children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header title={title} onSidebarToggle={() => setSidebarOpen(!sidebarOpen)} />
      <Sidebar open={sidebarOpen} role={role} />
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
        {children}
      </Box>
    </Box>
  );
}

export default DashboardLayout;

