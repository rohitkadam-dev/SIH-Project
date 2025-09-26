import { Grid, Card, CardContent, Typography } from '@mui/joy';

function ClubPerformance() {
  return (
    <Grid container spacing={2}>
      <Grid xs={12} md={4}>
        <Card variant="soft">
          <CardContent>
            <Typography level="h5">Events Held</Typography>
            <Typography level="h2" sx={{ mt: 1 }}>12</Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid xs={12} md={4}>
        <Card variant="soft">
          <CardContent>
            <Typography level="h5">Avg. Attendance</Typography>
            <Typography level="h2" sx={{ mt: 1 }}>84</Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid xs={12} md={4}>
        <Card variant="soft">
          <CardContent>
            <Typography level="h5">Active Members</Typography>
            <Typography level="h2" sx={{ mt: 1 }}>57</Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}

export default ClubPerformance;

