import { AppBar, Box, Button, Toolbar } from '@mui/material';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: '#fff',
        borderBottom: '1px solid #eee',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        {/* Logo */}
        <Box
          component={Link}
          to="/"
          sx={{
            display: 'flex',
            alignItems: 'center',
            textDecoration: 'none',
            fontWeight: 700,
            color: 'primary.main',
            fontSize: 20,
          }}
        >
          🏍️ PATABODA
        </Box>

        {/* Actions */}
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            component={Link}
            to="/login"
            variant="outlined"
            sx={{
              borderRadius: 999,
              px: 2.5,
            }}
          >
            Log In
          </Button>

          <Button
            component={Link}
            to="/signup"
            variant="contained"
            sx={{
              borderRadius: 999,
              px: 2.5,
            }}
          >
            Get Listed
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
