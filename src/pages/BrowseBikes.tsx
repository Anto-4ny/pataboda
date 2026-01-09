import {
  Box,
  Container,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import { useState } from 'react';
import BikeCard from '../components/cards/BikeCard';

export default function BrowseBikes() {
  const [tab, setTab] = useState('bikes');

  return (
    <Container maxWidth="md">
      <Box py={6}>
        <Typography variant="h4" fontWeight={700} textAlign="center">
          Browse Listings
        </Typography>

        <Typography
          textAlign="center"
          color="text.secondary"
          mt={1}
        >
          Find available motorbikes for rent or discover verified riders
          looking for work.
        </Typography>

        {/* Toggle */}
        <ToggleButtonGroup
          fullWidth
          exclusive
          value={tab}
          onChange={(_, value) => value && setTab(value)}
          sx={{ mt: 4, mb: 4 }}
        >
          <ToggleButton value="bikes">
            🚲 Available Bikes
          </ToggleButton>
          <ToggleButton value="riders">
            👤 Available Riders
          </ToggleButton>
        </ToggleButtonGroup>

        {/* Cards */}
        <Box display="grid" gap={3}   gridTemplateColumns={{xs: '1fr', sm: '1fr 1fr', lg: '1fr 1fr 1fr' }}>
          <BikeCard
            image="https://images.unsplash.com/photo-1525160354320-d8e92641c563"
            model="Honda CB125F"
            location="Nairobi CBD"
            price={800}
            terms="Must return with full tank. No overnight trips without prior agreement. Helmet included."
          />

          <BikeCard
            image="https://images.unsplash.com/photo-1605559424843-9c1e64e50b34"
            model="TVS HLX 150"
            location="Thika Road"
            price={700}
            terms="Fuel not included. Daily return required."
          />
        </Box>
      </Box>
    </Container>
  );
}
