import { Card, CardContent, Typography, Chip } from '@mui/joy';

function EventCard({ title, date, location, type = 'On Campus' }) {
  const chipColor = type === 'On Campus' ? 'primary' : 'neutral';
  return (
    <Card variant="outlined">
      <CardContent>
        <Typography level="h5" sx={{ mb: 0.5 }}>{title}</Typography>
        <Typography level="body-sm" color="neutral">{date} • {location}</Typography>
        <Chip size="sm" variant="soft" color={chipColor} sx={{ mt: 1 }}>{type}</Chip>
      </CardContent>
    </Card>
  );
}

export default EventCard;

