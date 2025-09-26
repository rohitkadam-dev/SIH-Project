import { useState } from 'react';
import DashboardLayout from '../../layout/Dashboard';
import { Box, Grid, Button } from '@mui/joy';
import UploadModal from '../../components/UploadModal';
import DocumentCard from '../../components/DocumentCard';

function PortfolioView() {
  const [open, setOpen] = useState(false);
  const documents = [
    { id: 1, title: 'Coursera: ML', category: 'Certificate', submittedAt: '2 days ago', status: 'Pending' },
    { id: 2, title: 'Hackathon Winner', category: 'Hackathon', submittedAt: '1 week ago', status: 'Approved' },
  ];

  return (
    <DashboardLayout title="e-Portfolio" role="Student">
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
        <Button variant="solid" onClick={() => setOpen(true)}>Upload</Button>
      </Box>
      <Grid container spacing={2}>
        {documents.map((doc) => (
          <Grid xs={12} md={6} key={doc.id}>
            <DocumentCard {...doc} />
          </Grid>
        ))}
      </Grid>
      <UploadModal open={open} onClose={() => setOpen(false)} onSubmit={() => setOpen(false)} />
    </DashboardLayout>
  );
}

export default PortfolioView;

