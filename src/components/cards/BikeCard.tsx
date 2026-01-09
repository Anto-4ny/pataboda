import { useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  Typography,
} from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PaywallModal from '../common/PaywallModal';

type Props = {
  image: string;
  model: string;
  location: string;
  price: number;
  terms: string;
};

export default function BikeCard({
  image,
  model,
  location,
  price,
  terms,
}: Props) {
  const [paywallOpen, setPaywallOpen] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  const handlePay = () => {
    // later this is where M-Pesa logic goes
    setUnlocked(true);
    setPaywallOpen(false);
  };

  return (
    <>
      <Card sx={{ borderRadius: 4 }}>
        <Box position="relative">
          <CardMedia component="img" height="200" image={image} />

          <Chip
            label="Verified"
            color="success"
            size="small"
            sx={{ position: 'absolute', top: 12, left: 12 }}
          />

          <Chip
            label={`KES ${price}/day`}
            color="primary"
            sx={{ position: 'absolute', top: 12, right: 12 }}
          />
        </Box>

        <CardContent>
          <Typography fontWeight={700}>{model}</Typography>

          <Stack direction="row" spacing={0.5} alignItems="center" mt={0.5}>
            <LocationOnIcon fontSize="small" color="action" />
            <Typography variant="body2" color="text.secondary">
              {location}
            </Typography>
          </Stack>

          <Box mt={2} p={1.5} bgcolor="#f5f5f5" borderRadius={2}>
            <Typography variant="body2">
              <strong>Owner&apos;s Terms:</strong> {terms}
            </Typography>
          </Box>

          {/* Contact section */}
          {unlocked ? (
            <Box mt={2} p={1.5} bgcolor="#E8F5E9" borderRadius={2}>
              <Typography fontWeight={600}>📞 Contact Owner</Typography>
              <Typography variant="body2">0712 345 678</Typography>
            </Box>
          ) : (
            <Button
              fullWidth
              variant="contained"
              sx={{ mt: 2, borderRadius: 999 }}
              onClick={() => setPaywallOpen(true)}
            >
              Contact Owner
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Paywall Modal */}
      <PaywallModal
        open={paywallOpen}
        onClose={() => setPaywallOpen(false)}
        onPay={handlePay}
      />
    </>
  );
}
