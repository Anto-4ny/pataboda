import {
  Box,
  Container,
  Divider,
  Stack,
  Typography,
} from '@mui/material';

export default function Footer() {
  return (
    <Box bgcolor="#f9f9f9" mt={8} pt={6}>
      <Container maxWidth="md">
        <Stack spacing={4}>
          {/* Brand */}
          <Box>
            <Typography variant="h6" color="primary" fontWeight={700}>
              🏍️ PATABODA
            </Typography>
            <Typography variant="body2" color="text.secondary" mt={1}>
              Kenya's trusted marketplace connecting motorbike owners with reliable riders.
            </Typography>
          </Box>

          {/* Links */}
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={4}
            justifyContent="space-between"
          >
            <Box>
              <Typography fontWeight={600}>Quick Links</Typography>
              <FooterLink text="Available Bikes" />
              <FooterLink text="Available Riders" />
              <FooterLink text="How It Works" />
              <FooterLink text="Terms of Use" />
            </Box>

            <Box>
              <Typography fontWeight={600}>For Users</Typography>
              <FooterLink text="List Your Bike" />
              <FooterLink text="Register as Rider" />
              <FooterLink text="Payment Guide" />
              <FooterLink text="FAQs" />
            </Box>

            <Box>
              <Typography fontWeight={600}>Contact Support</Typography>
              <Typography variant="body2">📞 0710970887</Typography>
              <Typography variant="body2">✉️ support@pataboda.co.ke</Typography>
              <Typography variant="body2">📍 Nairobi, Kenya</Typography>
            </Box>
          </Stack>

          <Divider />

          {/* Disclaimer */}
          <Typography variant="caption" color="text.secondary">
            PATABODA is strictly a technology platform. We do not own, manage,
            or lease motorbikes. We are NOT responsible for any loss, theft,
            accidents, or disputes between parties.
          </Typography>

          <Typography variant="caption" textAlign="center" color="text.secondary">
            © {new Date().getFullYear()} PATABODA. All rights reserved.
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}

function FooterLink({ text }: { text: string }) {
  return (
    <Typography
      variant="body2"
      color="text.secondary"
      sx={{ mt: 0.5, cursor: 'pointer' }}
    >
      {text}
    </Typography>
  );
}
