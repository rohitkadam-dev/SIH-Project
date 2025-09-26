import { Grid, Card, CardContent, Typography, Button, Stack } from '@mui/joy';

function ClubManagement() {
  return (
    <Grid container spacing={2}>
      <Grid xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography level="h5" sx={{ mb: 1 }}>Create Event</Typography>
            <Stack direction="row" spacing={1}>
              <Button variant="solid">New Event</Button>
              <Button variant="outlined">Manage Venues</Button>
            </Stack>
          </CardContent>
        </Card>
      </Grid>
      <Grid xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography level="h5" sx={{ mb: 1 }}>Members</Typography>
            <Typography level="body-sm" color="neutral">Add or remove members and assign roles.</Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}

export default ClubManagement;

