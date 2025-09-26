import React from 'react';
import { Box, Button, Typography, Container, Sheet, Grid, Card, CardContent, Link as JoyLink, Chip, Divider, List, ListItem } from '@mui/joy';
import { Link } from 'react-router-dom';

// Animations and simple SVG icons
const keyframes = `
  @keyframes float { 0% { transform: translateY(0) } 50% { transform: translateY(-8px) } 100% { transform: translateY(0) } }
  @keyframes pulse { 0%,100% { opacity: .6 } 50% { opacity: 1 } }
`;

const IconChecklist = () => (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>);
const IconShield = () => (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>);
const IconPortfolio = () => (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>);
const IconQR = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z"/></svg>);

// Header
function CatalystHeader() {
  return (
    <Sheet variant="soft" sx={{ position: 'sticky', top: 0, zIndex: 1100, backdropFilter: 'blur(8px)' }}>
      <Container sx={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', py: 1.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography level="h4" sx={{ fontWeight: 700 }}>Catalyst</Typography>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3 }}>
          <JoyLink component={Link} to="/student" fontWeight="md">For Students</JoyLink>
          <JoyLink component={Link} to="/faculty/validation" fontWeight="md">For Faculty</JoyLink>
          <JoyLink component={Link} to="/features" fontWeight="md">Features</JoyLink>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1.5 }}>
          <Button component={Link} to="/login" variant="outlined" size="sm">Login</Button>
          <Button component={Link} to="/register" variant="solid" size="sm">Get Started</Button>
        </Box>
      </Container>
    </Sheet>
  );
}

// Hero
function HeroSection() {
  return (
    <Container sx={{ py: { xs: 6, md: 10 } }}>
      <Grid container spacing={4} alignItems="center">
        <Grid xs={12} md={6}>
          <Typography level="h1" sx={{ fontSize: { xs: '2.25rem', md: '3.75rem' }, fontWeight: 800, lineHeight: 1.1, mb: 2 }}>
            Ignite Your Academic Journey.
          </Typography>
          <Typography level="body-lg" sx={{ color: 'text.tertiary', mb: 3 }}>
            Catalyst is the ultimate platform for students to track, verify, and showcase their extracurricular achievements through a dynamic, faculty-approved e-portfolio.
          </Typography>
          <Button component={Link} to="/register" size="lg" variant="solid">Create Your Portfolio for Free</Button>
        </Grid>
        <Grid xs={12} md={6}>
          <Box sx={{ position: 'relative', minHeight: 300 }}>
            {/* Animated network of nodes */}
            <Box sx={{ position: 'absolute', inset: 0, borderRadius: 'lg', overflow: 'hidden', bgcolor: 'background.level1' }} />
            {[
              { top: '20%', left: '15%' },
              { top: '35%', left: '70%' },
              { top: '60%', left: '30%' },
              { top: '75%', left: '65%' },
              { top: '45%', left: '45%' },
            ].map((n, i) => (
              <Box key={i} sx={{ position: 'absolute', top: n.top, left: n.left, width: 10, height: 10, borderRadius: '50%', bgcolor: 'primary.solidBg', animation: 'pulse 2.4s ease-in-out infinite', animationDelay: `${i * 250}ms` }} />
            ))}
            {/* connecting lines */}
            <Box sx={{ position: 'absolute', top: '22%', left: '16%', width: '34%', height: 2, bgcolor: 'primary.softHoverBg', transform: 'rotate(12deg)' }} />
            <Box sx={{ position: 'absolute', top: '65%', left: '30%', width: '40%', height: 2, bgcolor: 'primary.softHoverBg', transform: 'rotate(-8deg)' }} />
            <Box sx={{ position: 'absolute', top: '40%', left: '45%', width: '28%', height: 2, bgcolor: 'primary.softHoverBg', transform: 'rotate(18deg)' }} />
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}

// How It Works
function HowItWorks() {
  const items = [
    { icon: <IconChecklist />, title: 'Track', text: 'Easily log all club activities and upload achievement documents in one central hub.' },
    { icon: <IconShield />, title: 'Verify', text: 'Gain credibility with official faculty verification for your certificates and projects.' },
    { icon: <IconPortfolio />, title: 'Showcase', text: 'Instantly share your auto-generated, professional e-portfolio with anyone, anywhere.' },
  ];
  return (
    <Sheet variant="soft" sx={{ py: { xs: 5, md: 8 } }}>
      <Container>
        <Typography level="h2" sx={{ textAlign: 'center', mb: 4, fontWeight: 700 }}>How It Works</Typography>
        <Grid container spacing={2}>
          {items.map((it, idx) => (
            <Grid xs={12} md={4} key={idx}>
              <Card variant="outlined" sx={{ height: '100%', transition: 'transform .2s, box-shadow .2s', '&:hover': { transform: 'translateY(-4px)', boxShadow: 'lg' } }}>
                <CardContent>
                  <Box sx={{ color: 'primary.600', mb: 1 }}>{it.icon}</Box>
                  <Typography level="title-lg" sx={{ mb: 0.5 }}>{it.title}</Typography>
                  <Typography level="body-sm" color="neutral">{it.text}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Sheet>
  );
}

// Students section
function ForStudents() {
  return (
    <Container sx={{ py: { xs: 6, md: 9 } }}>
      <Grid container spacing={4} alignItems="center">
        <Grid xs={12} md={6}>
          <Sheet variant="outlined" sx={{ height: 260, borderRadius: 'lg', p: 2, position: 'relative' }}>
            <Box sx={{ position: 'absolute', inset: 0, p: 2 }}>
              <Typography level="title-md">Student Dashboard</Typography>
              <Card variant="soft" sx={{ mt: 2, animation: 'float 6s ease-in-out infinite' }}>
                <CardContent>
                  <Typography level="body-sm">Verified Certificate • Coursera ML</Typography>
                  <Chip size="sm" color="success" sx={{ mt: 1 }}>Verified</Chip>
                </CardContent>
              </Card>
              <Card variant="outlined" sx={{ mt: 2, animation: 'float 6s ease-in-out infinite', animationDelay: '1.2s' }}>
                <CardContent>
                  <Typography level="body-sm">Hackathon • Winner</Typography>
                  <Chip size="sm" color="warning" variant="soft" sx={{ mt: 1 }}>Pending</Chip>
                </CardContent>
              </Card>
            </Box>
          </Sheet>
        </Grid>
        <Grid xs={12} md={6}>
          <Typography level="h2" sx={{ fontWeight: 700, mb: 1 }}>Build a Portfolio That Stands Out.</Typography>
          <List size="sm" sx={{ '--ListItem-minHeight': '32px' }}>
            <ListItem><Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}><IconChecklist /><Typography level="body-md">Ditch the Paper: Secure digital record of achievements.</Typography></Box></ListItem>
            <ListItem><Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}><IconShield /><Typography level="body-md">Gain Credibility: Faculty-approved validations.</Typography></Box></ListItem>
            <ListItem><Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}><IconQR /><Typography level="body-md">Share Instantly: Personal QR for quick sharing.</Typography></Box></ListItem>
          </List>
        </Grid>
      </Grid>
    </Container>
  );
}

// Faculty section
function ForFaculty() {
  return (
    <Container sx={{ py: { xs: 6, md: 9 } }}>
      <Grid container spacing={4} alignItems="center">
        <Grid xs={12} md={6}>
          <Typography level="h2" sx={{ fontWeight: 700, mb: 1 }}>Streamline Oversight, Empower Students.</Typography>
          <List size="sm" sx={{ '--ListItem-minHeight': '32px' }}>
            <ListItem><Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}><IconShield /><Typography level="body-md">Effortless Validation with intuitive review flows.</Typography></Box></ListItem>
            <ListItem><Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}><IconChecklist /><Typography level="body-md">Centralized Tracking for all clubs and activities.</Typography></Box></ListItem>
            <ListItem><Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}><IconPortfolio /><Typography level="body-md">Reduce Admin Work via digital workflows.</Typography></Box></ListItem>
          </List>
        </Grid>
        <Grid xs={12} md={6}>
          <Sheet variant="outlined" sx={{ height: 260, borderRadius: 'lg', p: 2, position: 'relative' }}>
            <Box sx={{ position: 'absolute', inset: 0, p: 2 }}>
              <Typography level="title-md">Faculty Dashboard</Typography>
              <Card variant="soft" sx={{ mt: 2 }}>
                <CardContent>
                  <Typography level="body-sm">Validation Queue • 12 Pending</Typography>
                </CardContent>
              </Card>
              <Card variant="outlined" sx={{ mt: 2 }}>
                <CardContent>
                  <Typography level="body-sm">Club Performance • Monthly Report</Typography>
                </CardContent>
              </Card>
            </Box>
          </Sheet>
        </Grid>
      </Grid>
    </Container>
  );
}

// Final CTA
function FinalCTA() {
  return (
    <Sheet sx={{ py: { xs: 6, md: 10 }, background: 'linear-gradient(135deg, var(--joy-palette-primary-50), var(--joy-palette-primary-100))' }}>
      <Container sx={{ textAlign: 'center' }}>
        <Typography level="h2" sx={{ fontWeight: 800, mb: 2 }}>Ready to Catalyze Your Future?</Typography>
        <Button component={Link} to="/register" size="lg" variant="solid">Get Started for Free</Button>
      </Container>
    </Sheet>
  );
}

// Footer
function Footer() {
  return (
    <Sheet variant="outlined" sx={{ mt: 6 }}>
      <Container sx={{ py: 4 }}>
        <Grid container spacing={3}>
          <Grid xs={12} md={3}>
            <Typography level="h4" sx={{ fontWeight: 700, mb: 1 }}>Catalyst</Typography>
            <Typography level="body-sm" color="neutral">Our mission is to help every student showcase verified achievements with confidence.</Typography>
          </Grid>
          <Grid xs={6} md={3}>
            <Typography level="title-lg" sx={{ mb: 1 }}>Product</Typography>
            <List size="sm">
              <ListItem><JoyLink component={Link} to="/student">For Students</JoyLink></ListItem>
              <ListItem><JoyLink component={Link} to="/faculty/validation">For Faculty</JoyLink></ListItem>
              <ListItem><JoyLink component={Link} to="/features">Features</JoyLink></ListItem>
            </List>
          </Grid>
          <Grid xs={6} md={3}>
            <Typography level="title-lg" sx={{ mb: 1 }}>Company</Typography>
            <List size="sm">
              <ListItem><JoyLink component={Link} to="/about">About Us</JoyLink></ListItem>
              <ListItem><JoyLink component={Link} to="/contact">Contact</JoyLink></ListItem>
              <ListItem><JoyLink component={Link} to="/careers">Careers</JoyLink></ListItem>
            </List>
          </Grid>
          <Grid xs={12} md={3}>
            <Typography level="title-lg" sx={{ mb: 1 }}>Connect</Typography>
            <Typography level="body-sm" color="neutral">Privacy Policy • Terms of Service</Typography>
          </Grid>
        </Grid>
        <Divider sx={{ my: 2 }} />
        <Typography level="body-xs" color="neutral">© {new Date().getFullYear()} Catalyst. All rights reserved.</Typography>
      </Container>
    </Sheet>
  );
}

export default function Landing() {
  return (
    <>
      <style>{keyframes}</style>
      <CatalystHeader />
      <Box component="main">
        <HeroSection />
        <HowItWorks />
        <ForStudents />
        <ForFaculty />
        <FinalCTA />
      </Box>
      <Footer />
    </>
  );
}

