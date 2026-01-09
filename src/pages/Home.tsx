import {
  Box,
  Button,
  Chip,
  Container,
  Stack,
  Typography,
} from '@mui/material';
import { Link } from 'react-router-dom';
import BrowseRiders from './BrowseRiders';

export default function Home() {
  return (
    <Container maxWidth="md">
      <Box textAlign="center" py={{ xs: 6, md: 10 }}>
        {/* Badge */}
        <Chip
          label="Kenya's Trusted Boda Marketplace"
          color="success"
          variant="outlined"
          sx={{
            mb: 3,
            fontWeight: 600,
            bgcolor: '#E8F5E9',
          }}
        />

        {/* Heading */}
        <Typography variant="h3" fontWeight={700}>
          Connect Bike Owners
        </Typography>
        <Typography
          variant="h3"
          fontWeight={700}
          color="primary"
          gutterBottom
        >
          With Reliable Riders
        </Typography>

        {/* Description */}
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ maxWidth: 520, mx: 'auto', mt: 2 }}
        >
          PATABODA makes it easy to find the perfect match. List your motorbike
          or register as a rider and start earning today.
        </Typography>

        {/* CTA Buttons */}
        <Stack spacing={2} mt={4}>
          <Button
            component={Link}
            to="/signup?role=owner"
            size="large"
            variant="contained"
            sx={{
              borderRadius: 999,
              py: 1.5,
              fontSize: 16,
            }}
          >
            I Have a Bike →
          </Button>

          <Button
            component={Link}
            to="/signup?role=rider"
            size="large"
            variant="outlined"
            sx={{
              borderRadius: 999,
              py: 1.5,
              fontSize: 16,
            }}
          >
            I'm a Rider
          </Button>
        </Stack>

        {/* Stats */}
        <Stack
          direction="row"
          justifyContent="space-between"
          mt={6}
          px={{ xs: 1, sm: 4 }}
        >
          <Stat value="500+" label="Active Bikes" />
          <Stat value="1,200+" label="Verified Riders" />
          <Stat value="47" label="Counties" />
        </Stack>
      </Box>
      {/* Browse Riders Section */}
      <BrowseRiders />
    </Container>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <Box textAlign="center">
      <Typography variant="h5" fontWeight={700} color="primary">
        {value}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
    </Box>
  );
}
