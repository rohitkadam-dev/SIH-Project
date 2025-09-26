import { Box, List, ListItem, ListItemButton, ListItemDecorator, Typography } from '@mui/joy';
import { Link } from 'react-router-dom';
import FileUploadRoundedIcon from '@mui/icons-material/FileUploadRounded';
import EventNoteRoundedIcon from '@mui/icons-material/EventNoteRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';

function Sidebar({ open, role = 'Student' }) {
  const studentMenu = [
    { text: 'Dashboard', to: '/student', icon: <PersonRoundedIcon /> },
    { text: 'Portfolio', to: '/student/portfolio', icon: <PersonRoundedIcon /> },
    { text: 'Events', to: '/student/events', icon: <EventNoteRoundedIcon /> },
  ];

  const facultyMenu = [
    { text: 'Validation', to: '/faculty/validation', icon: <FileUploadRoundedIcon /> },
  ];

  const clubMenu = [
    { text: 'Club Dashboard', to: '/faculty/club', icon: <GroupsRoundedIcon /> },
    { text: 'Club Management', to: '/faculty/club/management', icon: <GroupsRoundedIcon /> },
    { text: 'Performance', to: '/faculty/club/performance', icon: <GroupsRoundedIcon /> },
  ];

  const menuItems = role === 'Student' ? studentMenu : role === 'ClubFaculty' ? [...facultyMenu, ...clubMenu] : facultyMenu;

  return (
    <Box
      component="nav"
      sx={{
        position: 'fixed',
        left: 0,
        top: 64,
        height: 'calc(100vh - 64px)',
        width: { xs: open ? 240 : 0, md: 240 },
        bgcolor: 'background.surface',
        borderRight: '1px solid',
        borderColor: 'divider',
        transition: 'width 0.2s ease',
        overflow: 'hidden',
        '& ul': { p: 2 },
      }}
    >
      <List>
        {menuItems.map((item, index) => (
          <ListItem key={index}>
            <ListItemButton component={Link} to={item.to}>
              <ListItemDecorator>{item.icon}</ListItemDecorator>
              <Typography level="body-sm">{item.text}</Typography>
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );
}

export default Sidebar;
