import { useState } from 'react';
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
} from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PaywallModal from '../common/PaywallModal';

type Props = {
  name: string;
  location: string;
  experience: number;
  bio: string;
  image: string;
};

export default function RiderCard({
  name,
  location,
  experience,
  bio,
  image,
}: Props) {
  const [paywallOpen, setPaywallOpen] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  const handlePay = () => {
    // later: integrate M-Pesa + Supabase here
    setUnlocked(true);
    setPaywallOpen(false);
  };

  return (
    <>
      <Card sx={{ borderRadius: 4 }}>
        <CardContent>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar src={image} sx={{ width: 56, height: 56 }} />

            <Box>
              <Typography fontWeight={700}>{name}</Typography>

              <Stack direction="row" spacing={0.5} alignItems="center">
                <LocationOnIcon fontSize="small" color="action" />
                <Typography variant="body2" color="text.secondary">
                  {location}
                </Typography>
              </Stack>
            </Box>
          </Stack>

          <Chip
            label={`${experience} years experience`}
            color="success"
            size="small"
            sx={{ mt: 2 }}
          />

          <Box mt={2} p={1.5} bgcolor="#f5f5f5" borderRadius={2}>
            <Typography variant="body2">{bio}</Typography>
          </Box>

          {/* Contact section */}
          {unlocked ? (
            <Box mt={2} p={1.5} bgcolor="#E8F5E9" borderRadius={2}>
              <Typography fontWeight={600}>📞 Contact Rider</Typography>
              <Typography variant="body2">0701 234 567</Typography>
            </Box>
          ) : (
            <Button
              fullWidth
              variant="contained"
              sx={{ mt: 2, borderRadius: 999 }}
              onClick={() => setPaywallOpen(true)}
            >
              Contact Rider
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
