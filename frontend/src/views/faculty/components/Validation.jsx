import { useState } from 'react';
import { Box, Grid, Snackbar } from '@mui/joy';
import DocumentCard from '../../../components/DocumentCard';

function Validation() {
  const [toast, setToast] = useState(null);
  const pendingDocs = [
    { id: 1, title: 'Coursera: ML', category: 'Certificate', submittedAt: '2 days ago', status: 'Pending' },
    { id: 2, title: 'IEEE Paper', category: 'Research Paper', submittedAt: '3 days ago', status: 'Pending' },
  ];

  const handleApprove = (docId) => setToast({ color: 'success', message: `Approved #${docId}` });
  const handleReject = (docId) => setToast({ color: 'danger', message: `Rejected #${docId}` });

  return (
    <Box>
      <Grid container spacing={2}>
        {pendingDocs.map((doc) => (
          <Grid xs={12} md={6} key={doc.id}>
            <DocumentCard
              {...doc}
              showActions
              onApprove={() => handleApprove(doc.id)}
              onReject={() => handleReject(doc.id)}
            />
          </Grid>
        ))}
      </Grid>
      <Snackbar open={!!toast} color={toast?.color} onClose={() => setToast(null)}>
        {toast?.message}
      </Snackbar>
    </Box>
  );
}

export default Validation;

