import { useMemo, useRef, useState } from 'react';
import DashboardLayout from '../../layout/Dashboard';
import { Box, Typography, Grid, Card, CardContent, Button, Link as JoyLink, Modal, ModalDialog, DialogTitle, DialogContent, DialogActions, Input, Chip, Stack, Select, Option } from '@mui/joy';
import { Link, useNavigate } from 'react-router-dom';
import UploadModal from '../../components/UploadModal';
import DocumentCard from '../../components/DocumentCard';

function StudentDashboard() {
  const navigate = useNavigate();
  const [uploadOpen, setUploadOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [filter, setFilter] = useState('All');
  const portfolioUrl = useMemo(() => `${window.location.origin}/u/demo-student`, []);
  const qrRef = useRef(null);

  // Mock data
  const verifiedCount = 7;
  const pendingCount = 2;
  const upcomingCount = 3;

  const allDocuments = [
    { id: 1, title: 'Coursera: Machine Learning', type: 'Certificate', date: '2025-09-10', status: 'Verified' },
    { id: 2, title: 'Hackathon Winner', type: 'Hackathon', date: '2025-09-02', status: 'Pending' },
    { id: 3, title: 'IEEE Paper: AI Ethics', type: 'Research Paper', date: '2025-08-21', status: 'Verified' },
    { id: 4, title: 'Summer Internship', type: 'Internship', date: '2025-08-10', status: 'Rejected' },
  ];

  const filteredDocs = allDocuments.filter((d) => filter === 'All' || d.status === filter);
  const pendingDocs = allDocuments.filter((d) => d.status === 'Pending').slice(0, 3);
  const recentActivity = [
    { id: 'a1', text: 'Your "IEEE Paper: AI Ethics" was verified by Dr. Sharma.' },
    { id: 'a2', text: 'A new task has been assigned in the Coding Club.' },
    { id: 'a3', text: 'Your internship proof is under review.' },
  ];

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(portfolioUrl);
      alert('Link copied to clipboard');
    } catch (e) {
      alert('Failed to copy link');
    }
  };

  const handleDownloadQR = () => {
    // Download the inline SVG as a file
    const svg = qrRef.current;
    if (!svg) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'catalyst-portfolio-qr.svg';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <DashboardLayout title="Student Dashboard" role="Student">
      {/* Header actions */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography level="h2" sx={{ fontWeight: 700 }}>Dashboard</Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="outlined" onClick={() => setShareOpen(true)}>Share Portfolio</Button>
          <Button variant="solid" onClick={() => setUploadOpen(true)}>+ Upload Document</Button>
        </Box>
      </Box>

      {/* Stats cards */}
      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid xs={12} md={4}>
          <Card variant="soft">
            <CardContent>
              <Typography level="title-md">Total Verified Documents</Typography>
              <Typography level="h1" sx={{ mt: 0.5 }}>{verifiedCount}</Typography>
              <Typography level="body-xs" color="neutral">Approved by faculty</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid xs={12} md={4}>
          <Card variant="soft">
            <CardContent>
              <Typography level="title-md">Pending Review</Typography>
              <Typography level="h1" sx={{ mt: 0.5 }}>{pendingCount}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid xs={12} md={4}>
          <Card variant="soft">
            <CardContent>
              <Typography level="title-md">Upcoming (7 days)</Typography>
              <Typography level="h1" sx={{ mt: 0.5 }}>{upcomingCount}</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Pending verifications */}
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
          <Typography level="title-lg">Pending Verifications</Typography>
          <JoyLink component={Link} to="/student/portfolio" onClick={(e) => { /* could pass filter via state */ }}>
            View All
          </JoyLink>
        </Box>
        <Grid container spacing={2}>
          {pendingDocs.map((doc) => (
            <Grid xs={12} md={6} key={doc.id}>
              <DocumentCard document={doc} />
            </Grid>
          ))}
          {pendingDocs.length === 0 && (
            <Grid xs={12}>
              <Card>
                <CardContent>
                  <Typography level="body-sm" color="neutral">No pending documents. Great job!</Typography>
                </CardContent>
              </Card>
            </Grid>
          )}
        </Grid>
      </Box>

      {/* Recent activity */}
      <Box>
        <Typography level="title-lg" sx={{ mb: 1 }}>Recent Activity</Typography>
        <Stack spacing={1}>
          {recentActivity.map((a) => (
            <Card key={a.id} variant="outlined">
              <CardContent>
                <Typography level="body-sm">{a.text}</Typography>
              </CardContent>
            </Card>
          ))}
        </Stack>
      </Box>

      {/* Share Portfolio Modal */}
      <Modal open={shareOpen} onClose={() => setShareOpen(false)}>
        <ModalDialog>
          <DialogTitle>Share your portfolio</DialogTitle>
          <DialogContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
              {/* Simple inline SVG QR placeholder */}
              <Box sx={{ p: 1, borderRadius: 'sm', bgcolor: 'background.level1' }}>
                <svg ref={qrRef} width="160" height="160" viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
                  <rect width="160" height="160" fill="#fff"/>
                  <rect x="10" y="10" width="40" height="40" fill="#000"/>
                  <rect x="110" y="10" width="40" height="40" fill="#000"/>
                  <rect x="10" y="110" width="40" height="40" fill="#000"/>
                  {/* pseudo-random dots */}
                  <rect x="70" y="30" width="10" height="10" fill="#000"/>
                  <rect x="90" y="50" width="10" height="10" fill="#000"/>
                  <rect x="70" y="70" width="10" height="10" fill="#000"/>
                  <rect x="50" y="90" width="10" height="10" fill="#000"/>
                  <rect x="90" y="90" width="10" height="10" fill="#000"/>
                  <rect x="70" y="110" width="10" height="10" fill="#000"/>
                </svg>
              </Box>
              <Input value={portfolioUrl} readOnly sx={{ width: '100%' }} />
            </Box>
          </DialogContent>
          <DialogActions>
            <Button variant="outlined" onClick={handleCopyLink}>Copy Link</Button>
            <Button variant="solid" onClick={handleDownloadQR}>Download QR</Button>
          </DialogActions>
        </ModalDialog>
      </Modal>

      {/* Upload Document Modal */}
      <UploadModal open={uploadOpen} onClose={() => setUploadOpen(false)} onSubmit={() => setUploadOpen(false)} />
    </DashboardLayout>
  );
}

export default StudentDashboard;
