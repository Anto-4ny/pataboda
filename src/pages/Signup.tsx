import {
  Box,
  Button,
  Container,
  MenuItem,
  TextField,
  Typography,
} from '@mui/material';
import { useState } from 'react';
import { supabase } from '../app/supabase';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const navigate = useNavigate();
  const [role, setRole] = useState<'owner' | 'rider'>('rider');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [license, setLicense] = useState('');
  const [experience, setExperience] = useState('');
  const [bikeModel, setBikeModel] = useState('');
  const [price, setPrice] = useState('');
  const [terms, setTerms] = useState('');

  const handleSignup = async () => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error || !data.user) {
      alert(error?.message);
      return;
    }

    await supabase.from('profiles').insert({
      id: data.user.id,
      role,
      full_name: fullName,
      phone,
      location,
    });

    if (role === 'rider') {
      await supabase.from('riders').insert({
        id: data.user.id,
        license_number: license,
        years_experience: Number(experience),
      });
    }

    if (role === 'owner') {
      await supabase.from('owners').insert({
        id: data.user.id,
        bike_model: bikeModel,
        daily_price: Number(price),
        terms,
      });
    }

    navigate('/');
  };

  return (
    <Container maxWidth="sm">
      <Box py={6}>
        <Typography variant="h5" fontWeight={700}>
          Create your Pataboda account
        </Typography>

        <TextField
          select
          label="I am a"
          fullWidth
          margin="normal"
          value={role}
          onChange={(e) => setRole(e.target.value as any)}
        >
          <MenuItem value="rider">Rider</MenuItem>
          <MenuItem value="owner">Bike Owner</MenuItem>
        </TextField>

        <TextField fullWidth label="Full Name" margin="normal" value={fullName} onChange={(e) => setFullName(e.target.value)} />
        <TextField fullWidth label="Email" margin="normal" value={email} onChange={(e) => setEmail(e.target.value)} />
        <TextField fullWidth label="Password" type="password" margin="normal" value={password} onChange={(e) => setPassword(e.target.value)} />
        <TextField fullWidth label="Phone" margin="normal" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <TextField fullWidth label="Location" margin="normal" value={location} onChange={(e) => setLocation(e.target.value)} />

        {role === 'rider' && (
          <>
            <TextField fullWidth label="License Number" margin="normal" value={license} onChange={(e) => setLicense(e.target.value)} />
            <TextField fullWidth label="Years of Experience" margin="normal" value={experience} onChange={(e) => setExperience(e.target.value)} />
          </>
        )}

        {role === 'owner' && (
          <>
            <TextField fullWidth label="Bike Model" margin="normal" value={bikeModel} onChange={(e) => setBikeModel(e.target.value)} />
            <TextField fullWidth label="Daily Price (KES)" margin="normal" value={price} onChange={(e) => setPrice(e.target.value)} />
            <TextField fullWidth label="Terms" margin="normal" value={terms} onChange={(e) => setTerms(e.target.value)} />
          </>
        )}

        <Button
          fullWidth
          variant="contained"
          size="large"
          sx={{ mt: 3, borderRadius: 999 }}
          onClick={handleSignup}
        >
          Sign Up
        </Button>
      </Box>
    </Container>
  );
}
