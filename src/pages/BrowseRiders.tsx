import {
  Box,
  Container,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import RiderCard from '../components/cards/RiderCard';

export default function BrowseRiders() {
  const [tab, setTab] = useState('riders');
  const navigate = useNavigate();

  return (
    <Container maxWidth="md">
      <Box py={6}>
        <Typography variant="h4" fontWeight={700} textAlign="center">
          Browse Listings
        </Typography>

        <Typography textAlign="center" color="text.secondary" mt={1}>
          Find verified riders ready to work or available bikes for rent.
        </Typography>

        <ToggleButtonGroup
          fullWidth
          exclusive
          value={tab}
          onChange={(_, value) => {
            if (!value) return;
            if (value === 'bikes') navigate('/bikes');
            if (value === 'riders') navigate('/riders');
            setTab(value);
          }}
          sx={{ mt: 4, mb: 4 }}
        >
          <ToggleButton value="bikes">🚲 Available Bikes</ToggleButton>
          <ToggleButton value="riders">👤 Available Riders</ToggleButton>
        </ToggleButtonGroup>

      <Box display="grid" gap={3}   gridTemplateColumns={{xs: '1fr', sm: '1fr 1fr', lg: '1fr 1fr 1fr' }}>
          <RiderCard
            name="John Mwangi"
            location="Kasarani"
            experience={4}
            bio="Experienced boda boda rider with clean driving record. Familiar with Nairobi routes."
            image="https://randomuser.me/api/portraits/men/32.jpg"
          />

          <RiderCard
            name="Peter Otieno"
            location="Kisumu"
            experience={6}
            bio="Reliable rider, disciplined and available for long-term engagement."
            image="https://randomuser.me/api/portraits/men/45.jpg"
          />
        </Box>
      </Box>
    </Container>
  );
}
