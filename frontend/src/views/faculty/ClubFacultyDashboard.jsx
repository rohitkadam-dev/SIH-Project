import { Typography, Grid, Card, CardContent, Button, Tabs, TabList, Tab, TabPanel } from '@mui/joy';
import DashboardLayout from '../../layout/Dashboard';
import ClubManagement from './components/ClubManagement';
import ClubPerformance from './components/ClubPerformance';

function ClubFacultyDashboard() {
  return (
    <DashboardLayout title="Club Faculty" role="ClubFaculty">
      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid xs={12} md={4}>
          <Card variant="soft">
            <CardContent>
              <Typography level="h5">Pending Approvals</Typography>
              <Typography level="h2" sx={{ mt: 1 }}>5</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid xs={12} md={4}>
          <Card variant="soft">
            <CardContent>
              <Typography level="h5">Upcoming Events</Typography>
              <Typography level="h2" sx={{ mt: 1 }}>3</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid xs={12} md={4}>
          <Card variant="soft">
            <CardContent>
              <Typography level="h5">Registered Students</Typography>
              <Typography level="h2" sx={{ mt: 1 }}>124</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Tabs defaultValue={0} sx={{ mt: 2 }}>
        <TabList>
          <Tab>Management</Tab>
          <Tab>Performance</Tab>
        </TabList>
        <TabPanel value={0}>
          <ClubManagement />
        </TabPanel>
        <TabPanel value={1}>
          <ClubPerformance />
        </TabPanel>
      </Tabs>
    </DashboardLayout>
  );
}

export default ClubFacultyDashboard;


