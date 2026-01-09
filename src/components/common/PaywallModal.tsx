import {
  Box,
  Button,
  Dialog,
  DialogContent,
  Typography,
} from '@mui/material';

type Props = {
  open: boolean;
  onClose: () => void;
  onPay: () => void;
};

export default function PaywallModal({ open, onClose, onPay }: Props) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogContent sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="h6" fontWeight={700}>
          Unlock Contact Details
        </Typography>

        <Typography color="text.secondary" mt={1}>
          Pay a one-time fee of <strong>KES 500</strong> to view contact details.
        </Typography>

        <Box mt={4}>
          <Button
            fullWidth
            variant="contained"
            size="large"
            sx={{ borderRadius: 999 }}
            onClick={onPay}
          >
            Pay KES 500
          </Button>

          <Button
            fullWidth
            sx={{ mt: 1 }}
            onClick={onClose}
          >
            Cancel
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
