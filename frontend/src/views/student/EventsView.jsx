import DashboardLayout from '../../layout/Dashboard';
import { Grid } from '@mui/joy';
import EventCard from '../../components/EventCard';

function EventsView() {
  const events = [
    { id: 1, title: 'Tech Talk: AI', date: 'Oct 15', location: 'Auditorium', type: 'On Campus' },
    { id: 2, title: 'Startup Meetup', date: 'Oct 20', location: 'City Hub', type: 'Off Campus' },
  ];

  return (
    <DashboardLayout title="Events" role="Student">
      <Grid container spacing={2}>
        {events.map((ev) => (
          <Grid xs={12} md={6} key={ev.id}>
            <EventCard {...ev} />
          </Grid>
        ))}
      </Grid>
    </DashboardLayout>
  );
}

export default EventsView;

