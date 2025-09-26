import { Box, IconButton, Typography, Button, Avatar } from '@mui/joy';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import NotificationsRoundedIcon from '@mui/icons-material/NotificationsRounded';

export default function Header({ title = 'Student Portfolio', onSidebarToggle, onLogout }) {
  return (
    <Box
      component="header"
      sx={{
        height: 64,
        position: 'fixed',
        right: 0,
        left: 0,
        top: 0,
        zIndex: 1000,
        bgcolor: 'background.surface',
        borderBottom: '1px solid',
        borderColor: 'divider',
        px: 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <IconButton 
          onClick={onSidebarToggle}
          variant="plain"
          sx={{ display: { xs: 'flex', md: 'none' } }}
        >
          <MenuRoundedIcon />
        </IconButton>
        <Typography level="h5" sx={{ fontWeight: 600 }}>
          {title}
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <IconButton variant="plain" size="sm">
          <NotificationsRoundedIcon />
        </IconButton>
        <Avatar
          variant="outlined"
          size="sm"
          src=""
          alt="User"
        />
        <Button size="sm" variant="outlined" onClick={onLogout}>Logout</Button>
      </Box>
    </Box>
  );
}

