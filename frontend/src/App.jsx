// src/App.jsx

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// --- 1. Import extendTheme here ---
import { CssBaseline, CssVarsProvider, extendTheme } from '@mui/joy';

// Import your page components
import Landing from './components/Landing';
import Register from "./components/Register";
import Login from "./components/Login";
import Dashboard from './Dashboard';
import ClubFacultyDashboard from './views/faculty/ClubFacultyDashboard';
import NonClubFacultDashboard from './views/faculty/NonClubFacultDashboard';
import StudentDashboard from './views/student/StudentDashboard';
import PortfolioView from './views/student/PortfolioView';
import EventsView from './views/student/EventsView';
import ValidationQueue from './views/faculty/ValidationQueue';

// Your custom theme definition
const theme = extendTheme({
  fontFamily: {
    body: '"Inter", sans-serif',
    display: '"Inter", sans-serif',
  },
  colorSchemes: {
    light: {
      palette: {
        primary: {
          solidBg: '#00796B',
          solidHoverBg: '#00695C',
          outlinedBorder: '#00796B',
          outlinedColor: '#00796B',
          softColor: '#00796B',
          softHoverBg: '#E0F2F1',
        },
        neutral: {
          outlinedBorder: '#BDBDBD',
        },
        background: {
          body: 'var(--joy-palette-neutral-50)',
        },
      },
    },
  },
});

export default function App() {
  return (
    <CssVarsProvider theme={theme}>
      <Router>
        <CssBaseline />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          {/* Student Routes */}
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/student/portfolio" element={<PortfolioView />} />
          <Route path="/student/events" element={<EventsView />} />
          {/* Faculty Routes */}
          <Route path="/faculty/club" element={<ClubFacultyDashboard />} />
          <Route path="/faculty/non-club" element={<NonClubFacultDashboard />} />
          <Route path="/faculty/validation" element={<ValidationQueue />} />
        </Routes>
      </Router>
    </CssVarsProvider>
  );
}