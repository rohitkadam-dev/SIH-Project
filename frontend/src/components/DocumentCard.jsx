import React from 'react';
import { Box, Button, Card, CardContent, CardOverflow, Chip, Divider, Typography } from '@mui/joy';

// A simple SVG icon component for demonstration
const FileTextIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
);

function DocumentCard({ document, showActions = false, onApprove = () => {}, onReject = () => {} }) {
  // Destructure properties from the document object for cleaner access
  const { title, type, date, status } = document;

  // Define status colors for the Chip component
  const statusColor = {
    Verified: 'success',
    Rejected: 'danger',
    Pending: 'warning',
  }[status];

  return (
    <Card variant="outlined" sx={{ boxShadow: 'sm' }}>
      <CardContent>
        {/* Header section with title and status chip */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
          <Typography level="title-lg">{title}</Typography>
          <Chip
            variant="soft"
            color={statusColor}
            size="sm"
          >
            {status}
          </Chip>
        </Box>
        {/* Sub-header with document type and date */}
        <Typography
          level="body-sm"
          startDecorator={<FileTextIcon />}
          sx={{ display: 'flex', alignItems: 'center', color: 'text.tertiary' }}
        >
          {type} • Submitted on {date}
        </Typography>
      </CardContent>

      {/* Action buttons are visually separated in a CardOverflow section */}
      {showActions && (
        <CardOverflow sx={{ bgcolor: 'background.level1' }}>
          <Divider inset="context" />
          <CardContent orientation="horizontal">
            <Typography level="body-xs" sx={{ flexGrow: 1 }}>Awaiting your review</Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button size="sm" color="danger" variant="outlined" onClick={() => onReject(document.id)}>
                Reject
              </Button>
              <Button size="sm" color="success" variant="solid" onClick={() => onApprove(document.id)}>
                Approve
              </Button>
            </Box>
          </CardContent>
        </CardOverflow>
      )}
    </Card>
  );
}

export default DocumentCard;

