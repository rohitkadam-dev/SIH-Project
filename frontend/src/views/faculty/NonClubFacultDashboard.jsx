import DashboardLayout from '../../layout/Dashboard';
import { Grid, Card, CardContent, Typography, Button } from '@mui/joy';
import { Link } from 'react-router-dom';

function NonClubFacultDashboard() {
  return (
    <DashboardLayout title="Faculty Dashboard" role="Faculty">
      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid xs={12} md={4}>
          <Card variant="soft">
            <CardContent>
              <Typography level="h5">Pending Reviews</Typography>
              <Typography level="h2" sx={{ mt: 1 }}>8</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid xs={12} md={4}>
          <Card variant="soft">
            <CardContent>
              <Typography level="h5">Approved</Typography>
              <Typography level="h2" sx={{ mt: 1 }}>42</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid xs={12} md={4}>
          <Card variant="soft">
            <CardContent>
              <Typography level="h5">Rejected</Typography>
              <Typography level="h2" sx={{ mt: 1 }}>6</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Card>
        <CardContent>
          <Typography level="h5" sx={{ mb: 1 }}>Actions</Typography>
          <Button component={Link} to="/faculty/validation" variant="solid">Go to Validation Queue</Button>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}

export default NonClubFacultDashboard;

